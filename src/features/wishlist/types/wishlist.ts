export type WishlistImage = {
  id: string;
  altText: string | null;
  imageUrl: string;
  isPrimary: boolean;
};

export type WishlistItem = {
  id: string;
  createdAt: string;
  slug: string;
  discountPercentage: number | null;
  image: WishlistImage;
  name: string;
  price: number;
  stockQuantity: number;
  discountedPrice: number | null;
};
