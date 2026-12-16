export const marketingConsentText = "I agree to receive promotional and marketing communications from ARS Green Steel.";

/** The six sales forms store an Indian mobile as ten digits, including ones starting with 91. */
export function normalizeIndianMobile(value: unknown) {
  if (typeof value !== "string") return "";
  const number = value.trim().replace(/^p:\s*/i, "").replace(/^'(?=\+91)/, "").replace(/[\s()-]/g, "");
  return /^(?:\+?91)?([6-9]\d{9})$/.exec(number)?.[1] ?? "";
}

export function readEnquiryContact(data: FormData) {
  return {
    phone: normalizeIndianMobile(data.get("phone")),
    marketingConsent: data.get("marketingConsent") === "yes",
  };
}

export function validateEnquiryContact(record: Record<string, unknown>, errors: Record<string, string>) {
  const phone = normalizeIndianMobile(record.phone);
  if (!phone) errors.phone = "Please enter a valid Indian mobile number.";
  // Earlier clients omit this field. Only a literal true can grant consent.
  if (record.marketingConsent !== undefined && typeof record.marketingConsent !== "boolean") {
    errors.form = "Please review the marketing preference and try again.";
  }
  return { phone, marketingConsent: record.marketingConsent === true };
}
