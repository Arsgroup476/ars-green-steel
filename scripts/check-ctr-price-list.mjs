import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";

async function loadModule(path) {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  });
  return import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
}

const { confirmedPriceList, priceListCsv, priceDescription } = await loadModule("../src/lib/price-list.ts");
const {
  calculatorBars, calculatorProducts, calculatorRegions, getWorkbookPriceRows, pricingWorkbookDetails,
} = await loadModule("../src/data/tmt-calculator.ts");
const sample = (region = "Tamil Nadu", product = "ARS Fe 550D") => ({
  region, product, rows: getWorkbookPriceRows(region, product), terms: pricingWorkbookDetails,
  updatedOn: "2026-12-17", // Local fixture only. Never infer an approval from the display date.
});
const list = (data) => confirmedPriceList(data, calculatorBars);
const fallback = "Check current ARS TMT steel reference rates per kg and per tonne for Chennai, Tamil Nadu and supported South Indian states. Compare grades and bar sizes.";

test("CSV and price claims require a confirmed review date, complete sizes, rates and matching terms", () => {
  const { rows, terms } = sample();
  for (const invalid of [
    ...[undefined, "", "2026-02-31", "9999-01-01", "20 Dec 2026"].map((updatedOn) => ({ updatedOn })),
    { rows: rows.slice(1) }, { rows: [rows[1], ...rows.slice(1)] },
    { rows: [{ ...rows[0], perKg: 0 }, ...rows.slice(1)] },
    { rows: [{ ...rows[0], perTon: NaN }, ...rows.slice(1)] },
    { terms: { ...terms, taxesIncluded: false } }, { terms: { ...terms, freightIncluded: true } },
  ]) {
    assert.equal(list({ ...sample(), ...invalid }), null);
    assert.equal(priceDescription(list({ ...sample(), ...invalid })), fallback);
  }
});

test("all eight selections export seven numeric rows, the selected date and quoted delivery terms", () => {
  for (const region of calculatorRegions) for (const product of calculatorProducts) {
    const data = sample(region, product);
    const { name, text } = priceListCsv(list(data));
    const slug = region.toLowerCase().replaceAll(" ", "-");
    assert.equal(name, `ars-tmt-price-${slug}-${product.includes("CRS") ? "crs-" : ""}fe-550d-${data.updatedOn}.csv`);
    const [header, ...rows] = text.trimEnd().split("\r\n");
    assert.equal(header, "State,Grade,Diameter_mm,Price_per_kg_INR,Price_per_tonne_INR,Rate_updated,GST,Delivery_terms,Rate_status");
    assert.equal(rows.length, 7);
    data.rows.forEach(({ size, perKg, perTon }, i) => {
      const price = perKg.toLocaleString("en-IN", { useGrouping: false, minimumFractionDigits: 2, maximumFractionDigits: 2 });
      assert.equal(rows[i], `${region},${product},${parseInt(size)},${price},${Math.round(perTon)},${data.updatedOn},Included,"Freight, transport, loading and unloading extra",Reference rate`);
    });
  }
});

test("server description uses only the default 12 mm row and the download's confirmed date", () => {
  const data = sample();
  data.rows = data.rows.map((row) => row.size === "12mm" ? { ...row, perKg: 74.6, perTon: 74600 } : row);
  assert.equal(priceDescription(list(data)), "ARS Fe 550D 12 mm: ₹74.60/kg in Tamil Nadu (17 Dec 2026), GST included. Compare bar sizes and state rates. Download the ARS price list.");
  assert.equal(priceDescription(list(sample("Kerala"))), fallback);
  assert.equal(priceDescription(list(sample("Tamil Nadu", "ARS CRS Fe 550D"))), fallback);
  assert.match(priceListCsv(list({ ...data, region: 'Test, "Area"' })).text, /"Test, ""Area"""/);
});
