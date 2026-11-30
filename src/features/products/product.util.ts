export function calculateDiscountedPrice(price: number, discountPercentage: number | null) {
  if (!discountPercentage) return null;
  return Number((price * (1 - discountPercentage / 100)).toFixed(2));
}
