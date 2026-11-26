export function formatPrice(
  amount: number | null,
  currency: string,
): string {
  if (amount === null) return "Price to be confirmed";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
