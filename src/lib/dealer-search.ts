import type { Dealer } from "@/data/dealers";

const dealerText = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");
const localityKey = (value: string) => dealerText(value).replace(/\bmyalapore\b/g, "mylapore");

function dealerPin(value: string) {
  const digits = value.replace(/\s+/g, "");
  return /^\d{6}$/.test(digits) ? digits : "";
}

export function searchDealers(dealers: Dealer[], query: string, state: string, city: string) {
  const text = localityKey(query);
  const pin = dealerPin(query);
  const primary = new Map<string, Dealer>();
  const broader = new Map<string, Dealer>();

  if (text || state || city) {
    for (const dealer of dealers) {
      if (state && dealer.state !== state) continue;
      if (city && dealer.city !== city) continue;
      if (primary.has(dealer.code)) continue;

      if (pin) {
        // Never match a complete PIN against telephone numbers or street text.
        if (dealerPin(dealer.pincode) !== pin) continue;
      } else if (text && (text === "mylapore" || dealerText(dealer.city) !== text)) {
        if (localityKey(dealer.searchText).includes(text)) broader.set(dealer.code, dealer);
        continue;
      }
      // A city hit takes precedence even if the code appeared in a broader hit first.
      broader.delete(dealer.code);
      primary.set(dealer.code, dealer);
    }
  }

  return {
    matches: [...primary.values(), ...broader.values()],
    primaryCount: primary.size,
    broaderCount: broader.size,
  };
}
