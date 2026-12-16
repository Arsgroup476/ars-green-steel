import "server-only";

import { createPrivateKey, createSign } from "node:crypto";
import { EnquiryWriteRejected, isDefiniteWriteRejection } from "@/lib/enquiry-delivery-error";

type AppendGoogleSheetRowOptions = {
  sheetName: string;
  rangeColumns: string;
  values: string[];
};

function base64Url(value: string | Buffer) {
  return Buffer.from(value).toString("base64url");
}

function normalizePrivateKey(value: string | undefined) {
  let privateKey = value?.trim();
  if (
    privateKey &&
    ((privateKey.startsWith('"') && privateKey.endsWith('"')) ||
      (privateKey.startsWith("'") && privateKey.endsWith("'")))
  ) {
    privateKey = privateKey.slice(1, -1);
  }
  return privateKey
    ?.replace(/\\+r\\+n/g, "\n")
    .replace(/\\+n/g, "\n")
    .replace(/\\+r/g, "\r")
    .replace(/\r\n/g, "\n")
    .trim();
}

function parsePrivateKey(privateKey: string) {
  const beginMarker = "-----BEGIN PRIVATE KEY-----";
  const endMarker = "-----END PRIVATE KEY-----";
  const beginIndex = privateKey.indexOf(beginMarker);
  const endIndex = privateKey.indexOf(endMarker, beginIndex + beginMarker.length);

  if (beginIndex < 0 || endIndex < 0) throw new Error("GOOGLE_PRIVATE_KEY_INVALID");

  const encodedKey = privateKey
    .slice(beginIndex + beginMarker.length, endIndex)
    .replace(/\s/g, "");

  if (!encodedKey || !/^[A-Za-z0-9+/]+={0,2}$/.test(encodedKey)) {
    throw new Error("GOOGLE_PRIVATE_KEY_INVALID");
  }

  return createPrivateKey({
    key: Buffer.from(encodedKey, "base64"),
    format: "der",
    type: "pkcs8",
  });
}

function getGoogleSheetsConfig() {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const privateKey = normalizePrivateKey(process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY);

  if (!spreadsheetId || !clientEmail || !privateKey) {
    throw new Error("GOOGLE_SHEETS_NOT_CONFIGURED");
  }

  return { spreadsheetId, clientEmail, privateKey };
}

async function getGoogleAccessToken(clientEmail: string, privateKey: string) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64Url(JSON.stringify({
    iss: clientEmail,
    scope: "https://www.googleapis.com/auth/spreadsheets",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  }));
  const unsignedToken = `${header}.${claims}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsignedToken);
  signer.end();
  const assertion = `${unsignedToken}.${base64Url(signer.sign(parsePrivateKey(privateKey)))}`;

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });

  if (!response.ok) throw new Error(`GOOGLE_AUTH_FAILED_${response.status}`);
  const data = await response.json() as { access_token?: string };
  if (!data.access_token) throw new Error("GOOGLE_AUTH_FAILED_NO_TOKEN");
  return data.access_token;
}

function safeSheetCell(value: string) {
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}

export function appendEnquiryRow({
  marketingConsent, values, ...options
}: AppendGoogleSheetRowOptions & { marketingConsent: boolean }) {
  // Leave the existing Lead Feedback cell for sales. Pre-release pending rows have no choice on file.
  const choice = marketingConsent === true ? "Yes" : marketingConsent === false ? "No" : "";
  return appendGoogleSheetRow({ ...options, values: [...values, "", choice] });
}

export async function appendGoogleSheetRow({ sheetName, rangeColumns, values }: AppendGoogleSheetRowOptions) {
  const normalizedSheetName = sheetName.trim();

  if (!normalizedSheetName || normalizedSheetName.length > 100 || !/^[\w .&()-]+$/.test(normalizedSheetName)) {
    throw new EnquiryWriteRejected("GOOGLE_SHEETS_NOT_CONFIGURED");
  }
  if (!/^[A-Z]+:[A-Z]+$/.test(rangeColumns)) throw new EnquiryWriteRejected("GOOGLE_SHEETS_RANGE_INVALID");

  let url: string;
  let accessToken: string;
  try {
    const { spreadsheetId, clientEmail, privateKey } = getGoogleSheetsConfig();
    accessToken = await getGoogleAccessToken(clientEmail, privateKey);
    const range = encodeURIComponent(`${normalizedSheetName}!${rangeColumns}`);
    url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;
  } catch (error) {
    throw new EnquiryWriteRejected(error);
  }
  const response = await fetch(url, {
    method: "POST",
    headers: { authorization: `Bearer ${accessToken}`, "content-type": "application/json" },
    body: JSON.stringify({ values: [values.map(safeSheetCell)] }),
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });

  if (!response.ok) {
    const errorCode = `GOOGLE_SHEETS_APPEND_FAILED_${response.status}`;
    if (isDefiniteWriteRejection(response.status)) throw new EnquiryWriteRejected(errorCode);
    throw new Error(errorCode);
  }
}

export async function googleSheetColumnContains(sheetName: string, column: string, value: string) {
  const { spreadsheetId, clientEmail, privateKey } = getGoogleSheetsConfig();
  if (!sheetName || sheetName.length > 100 || !/^[\w .&()-]+$/.test(sheetName)) {
    throw new Error("GOOGLE_SHEETS_NOT_CONFIGURED");
  }
  if (!/^[A-Z]+$/.test(column)) throw new Error("GOOGLE_SHEETS_RANGE_INVALID");

  const accessToken = await getGoogleAccessToken(clientEmail, privateKey);
  const range = encodeURIComponent(`${sheetName}!${column}:${column}`);
  const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${range}`, {
    headers: { authorization: `Bearer ${accessToken}` },
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`GOOGLE_SHEETS_READ_FAILED_${response.status}`);

  const payload = await response.json() as { values?: string[][] };
  return payload.values?.some((row) => row[0] === value) ?? false;
}
