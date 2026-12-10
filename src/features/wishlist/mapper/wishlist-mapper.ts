import type { DatabaseWishlistItem } from "@/src/features/wishlist/services/wishlist-service";
import type { WishlistItem } from "../types/wishlist";
import { calculateDiscountedPrice } from "@/src/features/products/product.util";
import { mapImages } from "./images.mapper";

export function mapWishlist(row: DatabaseWishlistItem): WishlistItem {
  return {
    id: row.product.id,
    slug: row.product.slug,
    name: row.product.name,
    price: row.product.price,
    discountPercentage: row.product.discount_percentage,
    discountedPrice: calculateDiscountedPrice(row.product.price, row.product.discount_percentage),
    image: mapImages(row.product.images)[0],
    stockQuantity: row.product.stock_quantity,
    createdAt: row.created_at,
  };
}
