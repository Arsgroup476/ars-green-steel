import "server-only";

import { createHash } from "node:crypto";
import { enquiryErrorCode } from "@/lib/enquiry-delivery-error";
import { deliverEnquiryWithMySql, getEnquiryPool, type EnquiryDeliveryResult, type EnquiryDetails } from "@/lib/enquiry-submissions";
import { sendMetaLeadEvent, type MetaLeadInput } from "@/lib/meta-conversions";
import { createSalesforceWebsiteEnquiry, type SalesforceWebsiteEnquiry } from "@/lib/salesforce";

type Validation<T> =
  | { ok: true; enquiry: T; submissionId: string; isHoneypot: boolean }
  | { ok: false; errors: Record<string, string> };

type EnquiryHandlerOptions<T> = {
  formType: MetaLeadInput["formType"];
  validate: (body: unknown) => Validation<T>;
  salesforceFields: (enquiry: T) => SalesforceWebsiteEnquiry;
  appendToSheets: (enquiry: T) => Promise<void>;
  messages: {
    success: string;
    tooLarge?: string;
    honeypot?: string;
    processing?: string;
    configuration?: string;
    failure?: string;
  };
};

const maximumBodyBytes = 16_384;
const duplicateWindowMs = 10 * 60 * 1000;

function response(body: object, status: number) {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

export function createEnquiryHandler<T extends EnquiryDetails>(options: EnquiryHandlerOptions<T>) {
  const { formType, validate, salesforceFields, appendToSheets, messages } = options;
  const recentSubmissions = new Map<string, number>();
  const processingMessage = messages.processing ?? "This enquiry is already being processed.";
  const largeBodyMessage = messages.tooLarge ?? "The enquiry is too large.";

  return async function POST(request: Request) {
    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > maximumBodyBytes) return response({ ok: false, message: largeBodyMessage }, 413);

    let body: unknown;
    try {
      const rawBody = await request.text();
      if (Buffer.byteLength(rawBody, "utf8") > maximumBodyBytes) {
        return response({ ok: false, message: largeBodyMessage }, 413);
      }
      body = JSON.parse(rawBody);
    } catch {
      return response({ ok: false, message: "Please review the form and try again." }, 400);
    }

    const validation = validate(body);
    if (!validation.ok) {
      return response({ ok: false, message: "Please correct the highlighted fields.", errors: validation.errors }, 400);
    }
    if (validation.isHoneypot) {
      return response({ ok: true, message: messages.honeypot ?? "Your enquiry has been received." }, 200);
    }

    const { enquiry, submissionId } = validation;
    const saveToSalesforce = async (data: T) => (await createSalesforceWebsiteEnquiry(salesforceFields(data))).recordId;
    const trackLead = (data: T) => sendMetaLeadEvent(request, {
      eventId: submissionId,
      formType,
      sourcePage: data.sourcePage,
      email: data.email,
      phone: data.phone,
    });

    try {
      const pool = getEnquiryPool();
      let result: EnquiryDeliveryResult;
      if (pool) {
        result = await deliverEnquiryWithMySql(pool, {
          formType, submissionId, enquiry, saveToSalesforce, saveToSheets: appendToSheets, trackLead,
        });
      } else {
        // Keep the existing delivery path available before the database is configured.
        const now = Date.now();
        for (const [key, expiresAt] of recentSubmissions) {
          if (expiresAt <= now) recentSubmissions.delete(key);
        }
        const key = createHash("sha256").update(submissionId).digest("hex");
        if (recentSubmissions.has(key)) return response({ ok: false, message: processingMessage }, 409);
        recentSubmissions.set(key, now + duplicateWindowMs);

        try {
          await saveToSalesforce(enquiry);
          await appendToSheets(enquiry);
          await trackLead(enquiry);
          result = "created";
        } catch (error) {
          recentSubmissions.delete(key);
          throw error;
        }
      }

      switch (result) {
        case "created":
          return response({ ok: true, message: messages.success }, 201);
        case "replayed":
          return response({ ok: true, replayed: true, message: messages.success }, 200);
        case "processing":
          return response({ ok: false, message: processingMessage }, 409);
        case "conflict":
          return response({ ok: false, message: "This enquiry already has different details. Refresh the page to start a new enquiry." }, 409);
        case "review":
          return response({
            ok: false,
            message: `Your enquiry was saved and delivery needs review. Please call ARS sales and quote reference ${submissionId}.`,
          }, 202);
      }
    } catch (error) {
      const reason = enquiryErrorCode(error);
      console.error("Enquiry delivery failed", { formType, submissionId, reason });
      const isConfigurationError = ["GOOGLE_SHEETS_NOT_CONFIGURED", "SALESFORCE_NOT_CONFIGURED", "ENQUIRY_MYSQL_URL_INVALID", "ER_NO_SUCH_TABLE"].includes(reason);
      return response({
        ok: false,
        message: isConfigurationError
          ? messages.configuration ?? "Enquiry service is being configured. Please call ARS sales or try again later."
          : messages.failure ?? "We could not send your enquiry. Please try again or call ARS sales.",
      }, 503);
    }
  };
}
