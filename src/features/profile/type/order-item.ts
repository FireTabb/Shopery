export type OrderItem = {
  id: string;
  productId: string | null;
  productName: string;
  productSlug: string;
  productImageUrl: string | null;
  productImageAlt: string | null;
  unitPrice: number;
  discountPercentage: number;
  quantity: number;
};
