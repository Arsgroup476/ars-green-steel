"use client";

import { useState } from "react";
import type { GradePair } from "./grade-comparison";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export default function ArsGradeDifference({ rows }: { rows: GradePair[] }) {
  const [mm, setMm] = useState(12);
  const row = rows.find((pair) => pair.mm === mm) ?? rows[0];
  if (!row) return null;

  const gap = Math.abs(row.feTonnePaise - row.crsTonnePaise);
  const amount = money.format(gap / 100).replace(/\.00$/, "");

  return (
    <div className="mt-6 rounded-xl border border-brand-blue/10 bg-surface-50 p-5 md:p-6">
      <label className="flex flex-col gap-2 text-sm font-bold text-ink-900 sm:flex-row sm:items-center sm:gap-4">
        Compare bar diameter
        <select
          className="focus-ring h-12 rounded-md border border-ink-900/15 bg-white px-3.5 text-base font-normal sm:min-w-36"
          value={row.mm}
          onChange={(event) => setMm(Number(event.target.value))}
        >
          {rows.map(({ mm }) => <option key={mm} value={mm}>{mm} mm</option>)}
        </select>
      </label>
      <div aria-live="polite" aria-atomic="true" className="mt-5 space-y-2 text-base leading-7 text-ink-900">
        <h3 className="font-display text-xl font-bold text-brand-blue">{row.mm} mm bars in Tamil Nadu</h3>
        <p>Fe 550D costs {row.feKg} per kg. CRS Fe 550D costs {row.crsKg} per kg.</p>
        <p className="font-bold">
          {gap === 0
            ? "Both grades have the same reference rate for this size."
            : `For one tonne, the difference is ${amount} before delivery charges.`}
        </p>
      </div>
      <p className="mt-3 text-sm leading-6 text-steel-700">
        Both rates include GST. Freight, loading and unloading are extra.
      </p>
    </div>
  );
}
