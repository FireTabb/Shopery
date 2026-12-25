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

export type Brand = {
  id: string;
  name: string;
};

export type tags = {
  id: string;
  name: string;
};

export type Product = {
  id: string;
  brand: Brand;
  tags: tags[];
  category: Category;
  createdAt: string;
  description: string | null;
  fullDescription: string | null;
  discountPercentage: number | null;
  images: ProductImage[];
  isFeatured: boolean;
  name: string;
  price: number;
  slug: string;
  stockQuantity: number;
  discountedPrice: number | null;
  rating: number;
  reviewCount: number;
};
