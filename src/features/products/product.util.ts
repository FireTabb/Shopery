export function calculateDiscountedPrice(price: number, discountPercentage: number | null) {
  if (!discountPercentage) return null;
  return price * (1 - discountPercentage / 100);
}