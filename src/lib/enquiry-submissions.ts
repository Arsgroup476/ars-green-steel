import "server-only";

import { createHash } from "node:crypto";
import { createPool, type Pool, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";
import { marketingConsentText, normalizeIndianMobile } from "@/lib/enquiry-contact";
import { enquiryErrorCode, EnquiryWriteRejected } from "@/lib/enquiry-delivery-error";
import type { MetaDeliveryStatus } from "@/lib/meta-conversions";

export type EnquiryDetails = {
  phone: string;
  marketingConsent: boolean;
  email?: string;
  sourcePage: string;
  submittedDate: string;
  submittedTime: string;
  timezone: string;
  isoTimestamp: string;
};

export type EnquiryDeliveryResult = "created" | "replayed" | "processing" | "conflict" | "review";

const salesforceStep = {
  pending: "salesforce_pending",
  sending: "salesforce_sending",
  review: "salesforce_review",
  next: "sheets_pending",
} as const;

const sheetsStep = {
  pending: "sheets_pending",
  sending: "sheets_sending",
  review: "sheets_review",
  next: "tracking_pending",
} as const;

type DeliveryStep = typeof salesforceStep | typeof sheetsStep;
type DeliveryPhase = DeliveryStep[keyof DeliveryStep] | "completed";

type SubmissionRow = RowDataPacket & {
  form_type: string;
  payload_hash: string;
  payload_json: string | null;
  phase: DeliveryPhase;
  stale: number;
};

type EnquiryDelivery<T> = {
  formType: string;
  submissionId: string;
  enquiry: T;
  saveToSalesforce: (enquiry: T) => Promise<string | null>;
  saveToSheets: (enquiry: T) => Promise<void>;
  trackLead: (enquiry: T) => Promise<MetaDeliveryStatus>;
};

let enquiryPool: Pool | undefined;

export function getEnquiryPool() {
  const connectionString = process.env.ENQUIRY_MYSQL_URL?.trim();
  if (!connectionString) return null;
  if (enquiryPool) return enquiryPool;

  try {
    const url = new URL(connectionString);
    const database = decodeURIComponent(url.pathname.slice(1));
    if (url.protocol !== "mysql:" || !url.hostname || !url.username || !url.password || !database || database.includes("/")) {
      throw new Error("Invalid MySQL connection settings");
    }
    enquiryPool = createPool({
      host: url.hostname.replace(/^\[|\]$/g, ""),
      port: url.port ? Number(url.port) : 3306,
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
      database,
      charset: "utf8mb4",
      jsonStrings: true,
      connectTimeout: 5_000,
      connectionLimit: 3,
      queueLimit: 12,
      ssl: url.searchParams.get("ssl") === "true" ? { rejectUnauthorized: true } : undefined,
    });
    return enquiryPool;
  } catch {
    throw new Error("ENQUIRY_MYSQL_URL_INVALID");
  }
}

function payloadHash(enquiry: EnquiryDetails, legacy = false) {
  const timestampFields = ["submittedDate", "submittedTime", "timezone", "isoTimestamp"];
  // A retry from an older page must still match the original, pre-consent submission.
  if (legacy) {
    timestampFields.push("marketingConsent");
    enquiry = { ...enquiry, phone: `+91${enquiry.phone}` };
  }
  const fields = Object.keys(enquiry).filter((key) => !timestampFields.includes(key)).sort();
  return createHash("sha256").update(JSON.stringify(enquiry, fields)).digest("hex");
}

async function advancePhase(
  pool: Pool,
  submissionId: string,
  from: DeliveryPhase,
  to: DeliveryPhase,
  errorCode: string | null = null,
  recordId: string | null = null,
) {
  const [result] = await pool.execute<ResultSetHeader>(
    `UPDATE enquiry_submissions
     SET phase = ?, error_code = ?, salesforce_record_id = COALESCE(?, salesforce_record_id)
     WHERE submission_id = ? AND phase = ?`,
    [to, errorCode, recordId, submissionId, from],
  );
  return result.affectedRows === 1;
}

async function deliverStep(
  pool: Pool,
  submissionId: string,
  step: DeliveryStep,
  write: () => Promise<string | null | void>,
) {
  if (!(await advancePhase(pool, submissionId, step.pending, step.sending))) return "processing" as const;

  let recordId: string | null | void;
  try {
    recordId = await write();
  } catch (error) {
    const reason = enquiryErrorCode(error);
    if (error instanceof EnquiryWriteRejected || reason === "GOOGLE_SHEETS_NOT_CONFIGURED") {
      await advancePhase(pool, submissionId, step.sending, step.pending, reason);
      throw error;
    }

    await advancePhase(pool, submissionId, step.sending, step.review, reason);
    console.error("Enquiry delivery needs review", { submissionId, phase: step.review, reason });
    return "review" as const;
  }

  // Keep the write claimed when its outcome could not be saved.
  try {
    if (!(await advancePhase(pool, submissionId, step.sending, step.next, null, recordId ?? null))) {
      throw new Error("ENQUIRY_PHASE_CHANGED");
    }
  } catch (error) {
    console.error("Could not record enquiry delivery outcome", {
      submissionId, phase: step.sending, reason: enquiryErrorCode(error),
    });
    return "review" as const;
  }
  return "sent" as const;
}

export async function deliverEnquiryWithMySql<T extends EnquiryDetails>(
  pool: Pool,
  delivery: EnquiryDelivery<T>,
): Promise<EnquiryDeliveryResult> {
  const { submissionId, formType, enquiry, saveToSalesforce, saveToSheets, trackLead } = delivery;
  const hash = payloadHash(enquiry);
  await pool.execute(
    `INSERT INTO enquiry_submissions
       (submission_id, form_type, payload_hash, payload_json, marketing_consent, consent_notice, source_page)
     VALUES (?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE submission_id = submission_id`,
    [submissionId, formType, hash, JSON.stringify(enquiry), enquiry.marketingConsent, marketingConsentText, enquiry.sourcePage],
  );

  const [[submission]] = await pool.execute<SubmissionRow[]>(
    `SELECT form_type, payload_hash, payload_json, phase,
            TIMESTAMPDIFF(SECOND, updated_at, CURRENT_TIMESTAMP(3)) >= 90 AS stale
     FROM enquiry_submissions WHERE submission_id = ?`,
    [submissionId],
  );
  if (!submission) throw new Error("ENQUIRY_SUBMISSION_MISSING");
  if (submission.form_type !== formType) return "conflict";
  if (submission.payload_hash !== hash && (enquiry.marketingConsent || submission.payload_hash !== payloadHash(enquiry, true))) {
    return "conflict";
  }
  if (submission.phase === "completed") return "replayed";
  if (submission.phase === "salesforce_review" || submission.phase === "sheets_review") return "review";
  if (submission.phase === "salesforce_sending" || submission.phase === "sheets_sending") {
    return submission.stale ? "review" : "processing";
  }
  if (!submission.payload_json) throw new Error("ENQUIRY_PAYLOAD_MISSING");

  const savedEnquiry = JSON.parse(submission.payload_json) as T;
  savedEnquiry.phone = normalizeIndianMobile(savedEnquiry.phone);
  if (!savedEnquiry.phone) throw new Error("ENQUIRY_PHONE_INVALID");
  if (submission.phase === "salesforce_pending") {
    const result = await deliverStep(pool, submissionId, salesforceStep, () => saveToSalesforce(savedEnquiry));
    if (result !== "sent") return result;
  }
  if (submission.phase !== "tracking_pending") {
    const result = await deliverStep(pool, submissionId, sheetsStep, () => saveToSheets(savedEnquiry));
    if (result !== "sent") return result;
  }

  const [completed] = await pool.execute<ResultSetHeader>(
    `UPDATE enquiry_submissions
     SET phase = 'completed', meta_status = 'attempting', payload_json = NULL
     WHERE submission_id = ? AND phase = 'tracking_pending'`,
    [submissionId],
  );
  if (completed.affectedRows !== 1) return "replayed";

  // Salesforce and Sheets are confirmed at this point. Tracking can never roll back the enquiry.
  try {
    const metaStatus = await trackLead(savedEnquiry);
    await pool.execute("UPDATE enquiry_submissions SET meta_status = ? WHERE submission_id = ?", [metaStatus, submissionId]);
  } catch (error) {
    console.error("Could not record enquiry tracking result", { submissionId, reason: enquiryErrorCode(error) });
  }
  return "created";
}
