// Exercise all six form validators without loading credentials or contacting providers.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

function load(path) {
  const source = readFileSync(new URL("../src/" + path + ".ts", import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const api = {};
  runInNewContext(outputText, {
    exports: api,
    require(name) {
      if (name === "server-only" || name === "@/lib/google-sheets") return {};
      assert(name.startsWith("@/"));
      return load(name.slice(2));
    },
  });
  return api;
}

const { normalizeIndianMobile, readEnquiryContact } = load("lib/enquiry-contact");

test("the input accepts formatted Indian numbers and keeps a local 91 prefix", () => {
  for (const value of ["9100000011", "+91 91000 00011", "919100000011", "p: +91 91000-00011", "'+919100000011"]) {
    assert.equal(normalizeIndianMobile(value), "9100000011");
  }
  for (const value of ["+1 9100000011", "1234567890", "910000001", "91000000111", "abc9100000011", 9100000011, null]) {
    assert.equal(normalizeIndianMobile(value), "");
  }
});

test("an unchecked box is optional and only the checked value opts in", () => {
  const data = new FormData();
  data.set("phone", "p: +91 91000 00011");
  assert.equal(readEnquiryContact(data).phone, "9100000011");
  assert.equal(readEnquiryContact(data).marketingConsent, false);
  data.set("marketingConsent", "yes");
  assert.equal(readEnquiryContact(data).marketingConsent, true);
});

const city = "Chennai";
const state = "Tamil Nadu";
const email = "qa@example.invalid";
const product = "ARS Fe 550D";
const projectType = "Residential";
const forms = [
  ["contact-enquiries", "validateContactEnquiry", "/contact", { email, city, enquiryType: "Product pricing" }],
  ["product-enquiries", "validateProductEnquiry", "/product-550d", { email, city, state, product }],
  ["quote-requests", "validateQuoteRequest", "/request-quote", { email, city, state, projectType, productType: product }],
  ["steel-testing-enquiries", "validateSteelTestingEnquiry", "/steel-testing", {
    projectType, area: "Anna Nagar", state, city, description: "Test enquiry",
  }],
  ["price-enquiries", "validatePriceEnquiry", "/tmt-steel-price-today", {
    region: state, city, product, size: "12mm", quantity: "2", unit: "tonnes",
  }],
  ["distributor-enquiries", "validateDistributorEnquiry", "/become-a-steel-distributor", {
    email, state, district: city, pincode: "600001", userType: "Dealer",
    enquiryType: "Business Enquiry", enquiryDetails: "Test enquiry",
  }],
];

for (const [module, name, sourcePage, details] of forms) {
  test(module + " validates phone and consent independently", () => {
    const validate = load("lib/" + module)[name];
    const input = { fullName: "ARS Test", submissionId: "test-00000000000001", phone: "+91 91000 00011", sourcePage, ...details };
    for (const choice of [{}, { marketingConsent: false }, { marketingConsent: true }]) {
      const result = validate({ ...input, ...choice });
      assert.equal(result.ok, true, JSON.stringify(result.errors));
      const record = result.enquiry ?? result.quoteRequest;
      assert.equal(record.phone, "9100000011");
      assert.equal(record.marketingConsent, choice.marketingConsent === true);
      assert.equal(record.sourcePage, sourcePage);
    }
    for (const marketingConsent of ["false", "yes", 1, null, {}]) {
      assert.equal(validate({ ...input, marketingConsent }).ok, false);
    }
    assert.ok(validate({ ...input, phone: "1234", marketingConsent: true }).errors.phone);
  });
}
