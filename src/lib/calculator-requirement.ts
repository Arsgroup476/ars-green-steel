import type { RequirementMode } from "@/data/tmt-calculator";

const kgFormat = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
const wholeNumberError = "Enter a whole number of rods or bundles.";

export function requirementError(raw: string, mode: RequirementMode, rods: number) {
  const value = raw.trim();
  if (!value || /^(?:0+(?:\.0*)?|\.0+)$/.test(value)) return "";
  if (mode !== "Weight (Kgs)" && !/^\d+$/.test(value)) return wholeNumberError;
  if (!/^(?:\d+\.?\d*|\.\d+)$/.test(value)) {
    return "Enter a valid weight in kilograms.";
  }
  if (!Number.isFinite(Number(value)) || !Number.isSafeInteger(rods)) return "Enter a smaller quantity.";
  if (mode === "Weight (Kgs)" && rods === 0) {
    return "This weight rounds to zero rods. Enter a larger weight or switch to Rods.";
  }
  return "";
}

// Subtract the displayed values in hundredths, without rounding workbook inputs.
function hundredths(display: string) {
  const [whole, fraction = ""] = display.replaceAll(",", "").split(".");
  return BigInt(whole + fraction.padEnd(2, "0"));
}

export function weightExplanation(input: number, rods: number, kilograms: number) {
  const requested = kgFormat.format(input);
  const estimated = kgFormat.format(kilograms);
  const difference = Number(hundredths(estimated) - hundredths(requested));
  const comparison = difference === 0
    ? "This matches your request."
    : `That is ${kgFormat.format(Math.abs(difference) / 100)} kg ${difference > 0 ? "above" : "below"} your request.`;
  const quantity = rods === 1 ? "1 rod weighs" : `${rods.toLocaleString("en-IN")} rods weigh`;
  return `You requested ${requested} kg. ${quantity} about ${estimated} kg. ${comparison}`;
}
