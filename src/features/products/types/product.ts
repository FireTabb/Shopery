export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type ProductImage = {
  id: string;
  altText: string | null;
  displayOrder: number | null;
  imageUrl: string;
  isPrimary: boolean;
};

export type Product = {
  id: string;
  category: Category;
  createdAt: string;
  description: string | null;
  discountPercentage: number | null;
  images: ProductImage[];
  isFeatured: boolean;
  name: string;
  price: number;
  slug: string;
  stockQuantity: number;
  discountedPrice: number | null;
};
