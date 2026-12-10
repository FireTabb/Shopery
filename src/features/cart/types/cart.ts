export type CartImage = {
  id: string;
  altText: string | null;
  imageUrl: string;
  isPrimary: boolean;
};

export type CartItem = {
  id: string;
  quantity: number;
  createdAt: string;
  slug: string;
  discountPercentage: number | null;
  image: CartImage;
  name: string;
  price: number;
  stockQuantity: number;
  discountedPrice: number | null;
};
