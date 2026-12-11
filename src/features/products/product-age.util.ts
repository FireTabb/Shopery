const TEN_DAYS = 10 * 24 * 60 * 60 * 1000;

export function isNewProduct(createdAt: string): boolean {
  const age = Date.now() - new Date(createdAt).getTime();
  return age >= 0 && age < TEN_DAYS;
}