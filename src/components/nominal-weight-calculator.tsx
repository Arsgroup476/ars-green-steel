"use client";

import { useId, useState, type FormEvent } from "react";
import { Calculator } from "lucide-react";

type Diameter = { size: string; kgPerMetre: number };

const fieldClass = "focus-ring mt-2 block h-12 w-full min-w-0 rounded-md border border-brand-blue/25 bg-white px-3 text-base font-normal text-ink-900";
const errorMessage = "Enter a valid bar length and a whole number of rods greater than zero.";

export function NominalWeightCalculator({ diameters }: { diameters: Diameter[] }) {
  const [length, setLength] = useState("12");
  const [result, setResult] = useState<{ perRod: string; total: string }>();
  const [error, setError] = useState("");
  const statusId = useId();

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const diameter = diameters.find(({ size }) => size === data.get("diameter"));
    const metres = length === "custom" ? String(data.get("customLength") ?? "").trim() : length;
    const rods = String(data.get("rods") ?? "").trim();
    const validLength = /^(?:\d+(?:\.\d{1,3})?|\.\d{1,3})$/.test(metres) && Number(metres) > 0;
    const validRods = /^\d+$/.test(rods) && Number(rods) > 0;
    const millimetres = Math.round(Number(metres) * 1000);
    if (!diameter || !validLength || !validRods || !Number.isSafeInteger(millimetres) || !Number.isSafeInteger(Number(rods))) {
      setError(errorMessage);
      setResult(undefined);
      return;
    }

    // Integer milligrams keep fractional grams until each final display rounding.
    const perRodMg = BigInt(Math.round(diameter.kgPerMetre * 1000)) * BigInt(millimetres);
    const formatKg = (mg: bigint) => {
      const grams = (mg + BigInt(500)) / BigInt(1000);
      return `${grams / BigInt(1000)}.${String(grams % BigInt(1000)).padStart(3, "0")} kg`;
    };
    setError("");
    setResult({ perRod: formatKg(perRodMg), total: formatKg(perRodMg * BigInt(rods)) });
  }

  return (
    <form
      aria-labelledby="calculate-tmt-steel-rod-weight"
      className="mt-6 rounded-[10px] border border-brand-blue/15 bg-surface-50 p-5 text-sm leading-6 text-ink-900 sm:p-7"
      onSubmit={calculate}
      onChange={() => { setError(""); setResult(undefined); }}
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="min-w-0 font-bold">
          Bar diameter
          <select className={fieldClass} name="diameter" defaultValue="12mm">
            {diameters.map(({ size }) => <option key={size} value={size}>{size.replace("mm", " mm")}</option>)}
          </select>
        </label>
        <label className="min-w-0 font-bold">
          Bar length
          <select className={fieldClass} name="length" value={length} onChange={(e) => setLength(e.target.value)}>
            <option value="12">12 m</option>
            <option value="12.2">Approx. 40 ft (12.2 m)</option>
            <option value="custom">Custom length (m)</option>
          </select>
        </label>
        {length === "custom" && (
          <label className="min-w-0 font-bold">
            Custom length (m)
            <input className={fieldClass} name="customLength" required inputMode="decimal" aria-describedby={statusId} />
          </label>
        )}
        <label className="min-w-0 font-bold">
          Number of rods
          <input className={fieldClass} name="rods" required inputMode="numeric" defaultValue="1" aria-describedby={statusId} />
        </label>
        <button type="submit" className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 self-end rounded-[8px] bg-brand-blue px-4 py-3 font-bold text-white transition hover:bg-brand-blue-dark">
          Calculate weight <Calculator size={17} aria-hidden="true" />
        </button>
      </div>
      <div id={statusId} role="status" aria-atomic="true">
        {error && <p className="mt-5 font-semibold text-brand-red">{error}</p>}
        {result && (
          <dl className="mt-6 grid gap-4 border-t border-brand-blue/20 pt-5 sm:grid-cols-2">
            {[["Nominal weight per rod", result.perRod], ["Total nominal weight", result.total]].map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="font-semibold text-steel-700">{label}</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-brand-blue tabular-nums [overflow-wrap:anywhere]">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <p className="mt-5 text-steel-700">These are nominal weight estimates based on the ARS chart. Actual supplied weight may vary. Use your confirmed ARS quotation for commercial quantities and pricing.</p>
    </form>
  );
}
