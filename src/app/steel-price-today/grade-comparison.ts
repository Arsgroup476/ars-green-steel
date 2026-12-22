import type { CalculatorBar, CalculatorProduct } from "@/data/tmt-calculator";

type GradeTable = {
  product: CalculatorProduct;
  effectiveOn?: string;
  terms: {
    taxesIncluded: boolean;
    freightIncluded: boolean;
    loadingAndUnloadingIncluded: boolean;
  };
  rows: { size: CalculatorBar["size"]; perKg: number; perTon: number }[];
};

export type GradePair = {
  mm: number;
  feKg: string;
  crsKg: string;
  feTonnePaise: number;
  crsTonnePaise: number;
};

function hasReferenceTerms({ terms }: GradeTable) {
  return terms.taxesIncluded === true && terms.freightIncluded === false && terms.loadingAndUnloadingIncluded === false;
}

function isEffective(date: string | undefined) {
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const start = Date.parse(date + "T00:00:00+05:30");
  return start <= Date.now() && new Date(date).toISOString().slice(0, 10) === date;
}

export function getTamilNaduGradePairs(tables: GradeTable[], perKgCurrency: Intl.NumberFormat): GradePair[] {
  const fe = tables.find((table) => table.product === "ARS Fe 550D");
  const crs = tables.find((table) => table.product === "ARS CRS Fe 550D");
  if (!fe || !crs || !isEffective(fe.effectiveOn) || fe.effectiveOn !== crs.effectiveOn) return [];
  // Both tables must support the same GST and delivery statement shown below the comparison.
  if (!hasReferenceTerms(fe) || !hasReferenceTerms(crs)) return [];

  return fe.rows.flatMap((row) => {
    const other = crs.rows.find((candidate) => candidate.size === row.size);
    if (!other || ![row.perKg, other.perKg].every((n) => Number.isFinite(n) && n > 0)) return [];
    // Round only at the paise boundary. The displayed kg and tonne amounts are already rounded.
    const feTonnePaise = Math.round(row.perTon * 100);
    const crsTonnePaise = Math.round(other.perTon * 100);
    if (![feTonnePaise, crsTonnePaise].every((n) => Number.isSafeInteger(n) && n > 0)) return [];

    return [{
      mm: Number.parseInt(row.size, 10),
      feKg: perKgCurrency.format(row.perKg),
      crsKg: perKgCurrency.format(other.perKg),
      feTonnePaise,
      crsTonnePaise,
    }];
  });
}
