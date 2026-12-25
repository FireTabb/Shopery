import type { DatabaseProduct } from "@/src/features/products/services/product-service";
import type { Product } from "../types/product";
import { calculateDiscountedPrice } from "../product.util";
import { mapImages } from "./images.mapper";

export function mapProduct(row: DatabaseProduct): Product {
  return {
    id: row.id,
    tags:
      row.product_tags
        ?.map((productTag) => productTag.tag)
        .filter((tag): tag is NonNullable<typeof tag> => Boolean(tag)) ?? [],
    category: row.category,
    name: row.name,
    price: row.price,
    brand: row.brand,
    discountPercentage: row.discount_percentage,
    discountedPrice: calculateDiscountedPrice(row.price, row.discount_percentage),
    images: mapImages(row.images),
    isFeatured: row.is_featured,
    slug: row.slug,
    stockQuantity: row.stock_quantity,
    createdAt: row.created_at,
    description: row.description,
    fullDescription: row.full_description,
    rating: row.review_stats?.[0]?.average_rating ?? 0,
    reviewCount: row.review_stats?.[0]?.review_count ?? 0,
  };
}
