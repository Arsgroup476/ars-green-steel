// Exercise the actual client dispatcher offline, including the individual tag switches.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const source = readFileSync(new URL("../src/lib/analytics.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
});

function client(ga, gtm, meta = false) {
  const google = [];
  const pixel = [];
  const api = {};
  const analyticsConfig = {
    ga4: { enabled: ga, measurementId: "G-TEST" },
    gtm: { enabled: gtm },
    metaPixel: { enabled: meta },
  };
  runInNewContext(outputText, {
    exports: api,
    window: { location: { pathname: "/contact" }, fbq: (...args) => pixel.push(args) },
    require(name) {
      if (name === "@/lib/analytics-config") return { analyticsConfig };
      assert.equal(name, "@next/third-parties/google");
      return {
        sendGAEvent: (...args) => google.push(args),
        sendGTMEvent: (variables) => google.push(variables),
      };
    },
  });
  return { api, google, pixel };
}

for (const ga of [true, false]) {
  for (const gtm of [true, false]) {
    test(`one named event per action when enabled (GA4 ${ga}, GTM ${gtm})`, () => {
      const { api, google, pixel } = client(ga, gtm);
      const click = { pagePath: "/contact", linkLocation: "footer", linkText: "call_ars" };
      api.trackGenerateLead({ formId: "contact_enquiry", formType: "contact_enquiry" });
      api.trackPhoneClick({ ...click, phoneContext: "business_phone" });
      api.trackWhatsAppClick({ ...click, linkText: "chat_on_whatsapp" });
      api.trackMetaPageView();
      assert.equal(pixel.length, 0);

      for (const name of ["generate_lead", "phone_click", "whatsapp_click"]) {
        const context = gtm && google.shift();
        if (gtm) {
          assert.equal(context.event, ga ? undefined : name);
          assert.equal(context.send_to, undefined);
          if (name === "generate_lead") assert.equal(context.form_id, "contact_enquiry");
        }
        if (ga) {
          const [command, event, { send_to, ...fields }] = google.shift();
          assert.equal(command, "event");
          assert.equal(event, name);
          assert.equal(send_to, "G-TEST");
          if (gtm) assert.deepEqual(fields, { ...context });
        }
      }
      assert.equal(google.length, 0);
    });
  }
}

test("Meta can run independently and keeps the server event ID", () => {
  const { api, pixel } = client(false, false, true);
  api.trackMetaPageView();
  api.trackMetaLead({ eventId: "test-id", formType: "price_enquiry" });
  assert.deepEqual(structuredClone(pixel), [
    ["track", "PageView"],
    ["track", "Lead", { content_category: "enquiry", form_type: "price_enquiry" }, { eventID: "test-id" }],
  ]);
});
