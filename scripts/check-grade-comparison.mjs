import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";

// Exercise the same workbook and pairing function as the page, with test-only effective dates.
async function loadModule(path) {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  });
  return import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
}

const { getTamilNaduGradePairs } = await loadModule("../src/app/steel-price-today/grade-comparison.ts");
const { calculatorProducts, getWorkbookPriceRows, pricingWorkbookDetails } = await loadModule("../src/data/tmt-calculator.ts");
const formatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const pairs = (tables) => getTamilNaduGradePairs(tables, formatter);
const fixture = () => calculatorProducts.map((product) => ({
  product,
  effectiveOn: "2020-01-01",
  terms: { ...pricingWorkbookDetails },
  rows: getWorkbookPriceRows("Tamil Nadu", product),
}));

test("both grades must have the same valid, effective date", () => {
  for (const date of [undefined, "", "2020-02-30", "2020/01/01", "2999-01-01"]) {
    assert.deepEqual(pairs(fixture().map((table) => ({ ...table, effectiveOn: date }))), []);
  }
  const tables = fixture();
  tables[1].effectiveOn = "2020-01-02";
  assert.deepEqual(pairs(tables), []);
  delete tables[1].effectiveOn;
  assert.deepEqual(pairs(tables), []);
});

test("both grades must support the published GST and delivery terms", () => {
  for (const key of ["taxesIncluded", "freightIncluded", "loadingAndUnloadingIncluded"]) {
    const tables = fixture();
    tables[0].terms[key] = !tables[0].terms[key];
    assert.deepEqual(pairs(tables), []);
    tables[1].terms[key] = tables[0].terms[key];
    assert.deepEqual(pairs(tables), []);
  }
});

test("pair by size and product independently of table and row order", () => {
  const tables = fixture().reverse();
  tables[1].rows.reverse();
  const matched = pairs(tables);
  assert.equal(matched.length, 7);
  for (const row of matched) {
    for (const [grade, kg, paise] of [
      ["ARS Fe 550D", row.feKg, row.feTonnePaise],
      ["ARS CRS Fe 550D", row.crsKg, row.crsTonnePaise],
    ]) {
      const source = tables.find((t) => t.product === grade).rows.find((r) => r.size === row.mm + "mm");
      assert.equal(kg, formatter.format(source.perKg));
      assert.equal(paise, Math.round(source.perTon * 100));
    }
  }
});

test("omit absent, zero and invalid rates", () => {
  const tables = fixture();
  assert.deepEqual(pairs(tables.slice(1)), []);
  tables[0].rows = tables[0].rows.filter((row) => row.size !== "12mm");
  tables[1].rows[0].perTon = 0;
  tables[1].rows[1].perKg = NaN;
  assert.deepEqual(pairs(tables).map((r) => r.mm), [16, 20, 25, 32]);
});

test("preserve a sub-rupee tonne gap even when formatted kg prices match", () => {
  const tables = fixture();
  for (const table of tables) {
    const perTon = table.product === "ARS Fe 550D" ? 78500 : 78500.27;
    table.rows = [{ size: "12mm", perTon, perKg: perTon / 1000 }];
  }
  const [row] = pairs(tables);
  assert.equal(row.feKg, row.crsKg);
  assert.equal(row.crsTonnePaise - row.feTonnePaise, 27);
  tables[1].rows = tables[0].rows;
  const [equal] = pairs(tables);
  assert.equal(equal.feTonnePaise, equal.crsTonnePaise);
});
