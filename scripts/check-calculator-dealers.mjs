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

const { dealers } = await loadModule("../src/data/dealers.ts");
const { searchDealers } = await loadModule("../src/lib/dealer-search.ts");
const { calculatorBars, calculateBar } = await loadModule("../src/data/tmt-calculator.ts");
const { requirementError, weightExplanation } = await loadModule("../src/lib/calculator-requirement.ts");
const byQuery = (text, state = "", city = "") => searchDealers(dealers, text, state, city);
const codes = (rows) => rows.map((row) => row.code);

test("a complete PIN only matches a PIN, including with spaces and active filters", () => {
  for (const pin of ["600001", " 600 001 "]) {
    assert.deepEqual(codes(byQuery(pin).matches), ["2SW03"]);
    assert.equal(byQuery(pin, "Kerala").matches.length, 0);
    assert.equal(byQuery(pin, "Tamil Nadu", "Chennai").matches.length, 0);
    assert.deepEqual(codes(byQuery(pin, "Tamil Nadu", "Mannadi").matches), ["2SW03"]);
    assert.equal(byQuery(pin, "", "Coimbatore").matches.length, 0);
  }
  assert.ok(byQuery("6000").matches.length > 1);
  assert.deepEqual(byQuery("").matches, []);
});

test("31 December feed separates city and address matches before pagination", () => {
  for (const [city, direct, other] of [["Coimbatore", 2, 36], ["Chennai", 179, 67]]) {
    const { matches, primaryCount, broaderCount } = byQuery("  " + city.toUpperCase());
    assert.equal(primaryCount, direct);
    assert.equal(broaderCount, other);
    assert.deepEqual(codes(matches.slice(0, direct)), codes(byQuery("", "", city).matches));
    assert.equal(new Set(codes(matches)).size, direct + other);
    assert.ok(matches.slice(0, direct).every((row) => row.city === city));
  }
  const tn = byQuery("Chennai", "Tamil Nadu");
  assert.equal(tn.primaryCount, 178);
  assert.ok(tn.matches.every((row) => row.state === "Tamil Nadu"));
  const locality = byQuery("Myalapore");
  assert.equal(locality.primaryCount, 0);
  assert.equal(locality.broaderCount, 252);
  assert.deepEqual(codes(locality.matches), codes(byQuery("Mylapore").matches));
});

test("a repeated code appears once in its most specific group", () => {
  const exact = byQuery("", "", "Coimbatore").matches[0];
  const address = { ...exact, city: "Other", searchText: "coimbatore" };
  const result = searchDealers([address, exact, address, exact], "Coimbatore", "", "");
  assert.deepEqual(result, { matches: [exact], primaryCount: 1, broaderCount: 0 });
});

test("all diameters reject fractional counts, allow unused rows and revalidate the original input", () => {
  for (const bar of calculatorBars) {
    for (const mode of ["Rods", "Bundles", "Weight (Kgs)"]) {
      const error = (raw) => requirementError(raw, mode, calculateBar(bar, mode, Number(raw)).rods);
      for (const raw of ["", "0", "0.00"]) assert.equal(error(raw), "");
      for (const raw of ["-1", "a2", "1e3", ".", "Infinity"]) assert.ok(error(raw));
      if (mode === "Weight (Kgs)") {
        assert.match(error("1"), /rounds to zero rods/);
        assert.equal(error("100.5"), "");
      } else {
        for (const raw of ["1.2", "100.5", ".5"]) assert.equal(error(raw), "Enter a whole number of rods or bundles.");
        assert.equal(error("1"), "");
      }
    }
  }
});

test("12 mm weight differences use displayed hundredths and keep the original workbook weight", () => {
  const bar = calculatorBars.find((row) => row.size === "12mm");
  const bundle = calculateBar(bar, "Bundles", 1);
  assert.equal(bundle.rods, 5);
  assert.equal(bundle.kilograms, 52.826);
  for (const [kg, expected] of [
    [10.5, "You requested 10.5 kg. 1 rod weighs about 10.57 kg. That is 0.07 kg above your request."],
    [100, "You requested 100 kg. 9 rods weigh about 95.09 kg. That is 4.91 kg below your request."],
    [1000, "You requested 1,000 kg. 95 rods weigh about 1,003.69 kg. That is 3.69 kg above your request."],
    [52.834, "You requested 52.83 kg. 5 rods weigh about 52.83 kg. This matches your request."],
  ]) {
    const { input, rods, kilograms } = calculateBar(bar, "Weight (Kgs)", kg);
    assert.equal(weightExplanation(input, rods, kilograms), expected);
  }
});
