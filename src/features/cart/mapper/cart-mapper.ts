import type { DatabaseCartItem } from "@/src/features/cart/services/cart-services";
import type { CartItem } from "../types/cart";
import { calculateDiscountedPrice } from "@/src/features/products/product.util";
import { mapImages } from "./images.mapper";

export function mapCart(row: DatabaseCartItem): CartItem {
  return {
    id: row.product.id,
    slug: row.product.slug,
    quantity: row.quantity,
    name: row.product.name,
    price: row.product.price,
    discountPercentage: row.product.discount_percentage,
    discountedPrice: calculateDiscountedPrice(row.product.price, row.product.discount_percentage),
    image: mapImages(row.product.images)[0],
    stockQuantity: row.product.stock_quantity,
    createdAt: row.created_at,
  };
}
