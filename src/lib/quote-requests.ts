import "server-only";

import { validateEnquiryContact } from "@/lib/enquiry-contact";
import { appendEnquiryRow } from "@/lib/google-sheets";
import {
  QUOTE_PRODUCT_TYPES,
  QUOTE_PROJECT_TYPES,
  QUOTE_REQUEST_SOURCE_PAGES,
  QUOTE_REQUEST_STATES,
  type QuoteProductType,
  type QuoteProjectType,
  type QuoteRequestSourcePage,
  type QuoteRequestState,
} from "@/lib/quote-request-options";

export { QUOTE_PRODUCT_TYPES, QUOTE_PROJECT_TYPES, QUOTE_REQUEST_STATES } from "@/lib/quote-request-options";

export type QuoteRequest = {
  fullName: string;
  phone: string;
  marketingConsent: boolean;
  email: string;
  state: QuoteRequestState;
  city: string;
  projectType: QuoteProjectType;
  productType: QuoteProductType;
  requirement: string;
  sourcePage: QuoteRequestSourcePage;
  submittedDate: string;
  submittedTime: string;
  timezone: "Asia/Kolkata";
  isoTimestamp: string;
};

export type QuoteRequestValidationResult =
  | { ok: true; quoteRequest: QuoteRequest; submissionId: string; isHoneypot: boolean }
  | { ok: false; errors: Record<string, string> };

const allowedRequestKeys = new Set([
  "fullName", "phone", "marketingConsent", "email", "state", "city", "projectType", "productType",
  "requirement", "sourcePage", "website", "submissionId",
]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const indiaTimeZone = "Asia/Kolkata" as const;
const legacyQuoteProductTypes: Record<string, QuoteProductType> = {
  "ARS 550D": "ARS Fe 550D",
  "ARS Fe550D": "ARS Fe 550D",
  "ARS CRS 550D": "ARS CRS Fe 550D",
  "ARS CRS Fe550D": "ARS CRS Fe 550D",
  "ARS 550D CRS": "ARS CRS Fe 550D",
};

function cleanText(value: unknown) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function cleanMultilineText(value: unknown) {
  return typeof value === "string" ? value.trim().replace(/\r\n?/g, "\n") : "";
}

function isAllowed<T extends readonly string[]>(values: T, value: string): value is T[number] {
  return values.includes(value);
}

function normalizeQuoteProductType(value: string) {
  return legacyQuoteProductTypes[value] ?? value;
}

function formatIndiaDateTime(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: indiaTimeZone,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    submittedDate: `${values.day}/${values.month}/${values.year}`,
    submittedTime: `${values.hour}:${values.minute}:${values.second}`,
  };
}

export function validateQuoteRequest(value: unknown, now = new Date()): QuoteRequestValidationResult {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { ok: false, errors: { form: "Please review the form and try again." } };
  }

  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((key) => !allowedRequestKeys.has(key))) {
    return { ok: false, errors: { form: "The quote request contains unsupported data." } };
  }

  const errors: Record<string, string> = {};
  const fullName = cleanText(record.fullName);
  const email = cleanText(record.email).toLowerCase();
  const state = cleanText(record.state);
  const city = cleanText(record.city);
  const projectType = cleanText(record.projectType);
  const productType = normalizeQuoteProductType(cleanText(record.productType));
  const requirement = cleanMultilineText(record.requirement);
  const sourcePage = cleanText(record.sourcePage);
  const website = cleanText(record.website);
  const submissionId = cleanText(record.submissionId);

  if (fullName.length < 2) errors.fullName = "Please enter your full name.";
  else if (fullName.length > 100) errors.fullName = "Full name must be 100 characters or fewer.";
  const { phone, marketingConsent } = validateEnquiryContact(record, errors);
  if (!emailPattern.test(email) || email.length > 254) errors.email = "Please enter a valid email address.";
  if (!isAllowed(QUOTE_REQUEST_STATES, state)) errors.state = "Please select an approved state.";
  if (city.length < 2) errors.city = "Please enter the city or project location.";
  else if (city.length > 120) errors.city = "City or project location must be 120 characters or fewer.";
  if (!isAllowed(QUOTE_PROJECT_TYPES, projectType)) errors.projectType = "Please select an approved project type.";
  if (!isAllowed(QUOTE_PRODUCT_TYPES, productType)) errors.productType = "Please select an approved product.";
  if (requirement.length > 1000) errors.requirement = "Requirement must be 1,000 characters or fewer.";
  if (!isAllowed(QUOTE_REQUEST_SOURCE_PAGES, sourcePage)) errors.form = "The quote request source is not supported.";
  if (!/^[a-zA-Z0-9-]{16,80}$/.test(submissionId)) errors.form = "Please refresh the page and try again.";

  if (Object.keys(errors).length) return { ok: false, errors };

  const { submittedDate, submittedTime } = formatIndiaDateTime(now);
  return {
    ok: true,
    submissionId,
    isHoneypot: Boolean(website),
    quoteRequest: {
      fullName,
      phone,
      marketingConsent,
      email,
      state: state as QuoteRequestState,
      city,
      projectType: projectType as QuoteProjectType,
      productType: productType as QuoteProductType,
      requirement,
      sourcePage: sourcePage as QuoteRequestSourcePage,
      submittedDate,
      submittedTime,
      timezone: indiaTimeZone,
      isoTimestamp: now.toISOString(),
    },
  };
}

export async function appendQuoteRequestToGoogleSheets(quoteRequest: QuoteRequest) {
  const sheetName = process.env.GOOGLE_SHEETS_QUOTE_REQUESTS_SHEET_NAME?.trim();
  if (!sheetName) throw new Error("GOOGLE_SHEETS_NOT_CONFIGURED");

  await appendEnquiryRow({
    marketingConsent: quoteRequest.marketingConsent,
    sheetName,
    rangeColumns: "A:O",
    values: [
      quoteRequest.fullName, quoteRequest.phone, quoteRequest.email, quoteRequest.state,
      quoteRequest.city, quoteRequest.projectType, quoteRequest.productType, quoteRequest.requirement,
      quoteRequest.sourcePage, quoteRequest.submittedDate, quoteRequest.submittedTime,
      quoteRequest.timezone, quoteRequest.isoTimestamp,
    ],
  });
}
