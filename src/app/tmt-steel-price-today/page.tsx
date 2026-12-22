import SteelPriceTodayPage from "@/app/steel-price-today/page";

export { metadata } from "@/app/steel-price-today/page";

export const revalidate = 86400;

export default function TmtSteelPriceTodayPage() {
  return <SteelPriceTodayPage />;
}
