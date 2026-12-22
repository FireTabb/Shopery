import "server-only";

import { createClient } from "@/src/lib/supabase/server";
import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { QueryData } from "@supabase/supabase-js";
import { mapReview } from "../mapper/review.mapper";

const REVIEW_SELECT = `
  id,
  user_id,
  product_id,
  rate,
  text,
  created_at,
  profile:profiles (
    first_name,
    last_name
  )
`;

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

const reviewsQuery = (supabase: SupabaseClient, productId: string) =>
  supabase
    .from("reviews")
    .select(REVIEW_SELECT)
    .eq("product_id", productId)
    .order("created_at", { ascending: false });

type ReviewsData = QueryData<ReturnType<typeof reviewsQuery>>;

export type DatabaseReview = ReviewsData[number];

export async function getProductReviews(productId: string) {
  const supabase = await createClient();

  const { data, error } = await reviewsQuery(supabase, productId);

  if (error) {
    throw new AppError({
      message: "Failed to fetch product reviews.",
      code: ERROR_CODES.REVIEW_FETCH_FAILED,
      cause: error,
    });
  }

  return data.map(mapReview);
}
