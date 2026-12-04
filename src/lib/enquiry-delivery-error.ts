import "server-only";

export function enquiryErrorCode(error: unknown) {
  const reason = error instanceof Error ? error.message : "";
  if (/^[A-Z][A-Z0-9_]{1,119}$/.test(reason)) return reason;

  const code = error instanceof Error && "code" in error ? error.code : undefined;
  return typeof code === "string" && /^[A-Z][A-Z0-9_]{1,119}$/.test(code) ? code : "UNKNOWN_ERROR";
}

/** The provider could not have accepted this write. Another attempt is safe. */
export class EnquiryWriteRejected extends Error {
  constructor(reason: unknown) {
    super(typeof reason === "string" ? reason : enquiryErrorCode(reason));
  }
}

export function isDefiniteWriteRejection(status: number) {
  return [400, 401, 403, 404, 422, 429].includes(status);
}
