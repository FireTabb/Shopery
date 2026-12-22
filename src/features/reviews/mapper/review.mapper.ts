import type { DatabaseReview } from "@/src/features/reviews/services/get-product-reviews";
import type { Review } from "../types/review";

export function mapReview(row: DatabaseReview): Review {
  return {
    id: row.id,
    userId: row.user_id,
    productId: row.product_id,
    rate: row.rate,
    text: row.text,
    createdAt: row.created_at,
    profile: row.profile
      ? {
          firstName: row.profile.first_name,
          lastName: row.profile.last_name,
        }
      : null,
  };
}
