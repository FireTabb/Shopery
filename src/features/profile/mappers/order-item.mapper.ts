import type { DatabaseOrderItem } from "../services/order-item-services";
import type { OrderItem } from "../type/order-item";

export function mapOrderItem(row: DatabaseOrderItem): OrderItem {
  return {
    id: row.id,
    productName: row.product_name,
    discountPercentage: row.discount_percentage,
    productId: row.product_id,
    productImageUrl: row.product_image_url,
    productImageAlt: row.product_image_alt,
    productSlug: row.product_slug,
    quantity: row.quantity,
    unitPrice: row.unit_price,
  };
}
