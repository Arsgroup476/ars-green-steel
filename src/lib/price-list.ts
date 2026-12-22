import type { CalculatorBar, CalculatorProduct, CalculatorRegion } from "@/data/tmt-calculator";

type Rate = Pick<CalculatorBar, "size"> & { perKg: number; perTon: number };
type Selection = {
  region: CalculatorRegion;
  product: CalculatorProduct;
  rows: readonly Rate[];
  updatedOn?: string;
  terms: { taxesIncluded: boolean; freightIncluded: boolean; loadingAndUnloadingIncluded: boolean };
};

// Record only ARS-confirmed reviews for this workbook, including unchanged rates.
// Clear the affected entries when the workbook changes. Display and effective dates are separate.
export const rateReviews: Partial<Record<CalculatorRegion, Partial<Record<CalculatorProduct, string>>>> = {};

export function confirmedPriceList(selection: Selection, sizes: readonly Pick<CalculatorBar, "size">[]) {
  const { updatedOn, rows, terms } = selection;
  if (!updatedOn || !/^\d{4}-\d{2}-\d{2}$/.test(updatedOn)) return null;
  const start = Date.parse(updatedOn + "T00:00:00+05:30");
  if (!Number.isFinite(start) || start > Date.now() || new Date(updatedOn).toISOString().slice(0, 10) !== updatedOn) return null;
  if (!terms.taxesIncluded || terms.freightIncluded || terms.loadingAndUnloadingIncluded) return null;
  if (rows.length !== 7 || rows.length !== sizes.length || !rows.every((row, i) =>
    row.size === sizes[i].size && [row.perKg, row.perTon].every((rate) => Number.isFinite(rate) && rate > 0)
  )) return null;
  return { ...selection, updatedOn };
}

type PriceList = NonNullable<ReturnType<typeof confirmedPriceList>>;
const kg = new Intl.NumberFormat("en-IN", { useGrouping: false, minimumFractionDigits: 2, maximumFractionDigits: 2 });
const tonne = new Intl.NumberFormat("en-IN", { useGrouping: false, maximumFractionDigits: 0 });

function csvField(value: string) {
  return /[,"\r\n]/.test(value) ? '"' + value.replaceAll('"', '""') + '"' : value;
}

export function priceListCsv({ region, product, rows, updatedOn }: PriceList) {
  const slug = (value: string) => value.toLowerCase().replaceAll(" ", "-");
  const name = `ars-tmt-price-${slug(region)}-${slug(product.replace(/^ARS /, ""))}-${updatedOn}.csv`;
  const header = "State,Grade,Diameter_mm,Price_per_kg_INR,Price_per_tonne_INR,Rate_updated,GST,Delivery_terms,Rate_status";
  const lines = rows.map((row) => [
    region, product, row.size.replace("mm", ""), kg.format(row.perKg), tonne.format(row.perTon),
    updatedOn, "Included", "Freight, transport, loading and unloading extra", "Reference rate",
  ].map(csvField).join(","));
  return { name, text: [header, ...lines].join("\r\n") + "\r\n" };
}

export function reviewDateLabel(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  }).format(new Date(date));
}

export function priceDescription(list: PriceList | null) {
  const ref = list?.rows.find((row) => row.size === "12mm");
  if (!ref || list?.region !== "Tamil Nadu" || list.product !== "ARS Fe 550D") {
    return "Check current ARS TMT steel reference rates per kg and per tonne for Chennai, Tamil Nadu and supported South Indian states. Compare grades and bar sizes.";
  }
  return `ARS Fe 550D 12 mm: ₹${kg.format(ref.perKg)}/kg in Tamil Nadu (${reviewDateLabel(list.updatedOn)}), GST included. Compare bar sizes and state rates. Download the ARS price list.`;
}
