import "server-only";

import { createClient } from "@/src/lib/supabase/server";
import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { QueryData } from "@supabase/supabase-js";

const WISHLIST_SELECT = `
  id,
  created_at,
  product:products (
    id,
    name,
    price,
    slug,
    discount_percentage,
    stock_quantity,
    images:product_images (
      id,
      image_url,
      alt_text,
      display_order,
      is_primary
    )
  )
`;

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

const wishlistQuery = (supabase: SupabaseClient) =>
  supabase.from("wishlist_items").select(WISHLIST_SELECT).order("created_at", { ascending: false });

type WishlistData = QueryData<ReturnType<typeof wishlistQuery>>;

export type DatabaseWishlistItem = WishlistData[number];

export async function getWishlist() {
  const supabase = await createClient();

  const { data, error } = await wishlistQuery(supabase);

  if (error) {
    throw new AppError({
      message: "Failed to fetch wishlist.",
      code: ERROR_CODES.WISHLIST_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}

export async function getWishlistProductIds() {
  const supabase = await createClient();

  const { data, error } = await supabase.from("wishlist_items").select("product_id");

  if (error) {
    throw new AppError({
      message: "Failed to fetch wishlist product IDs.",
      code: ERROR_CODES.WISHLIST_FETCH_FAILED,
      cause: error,
    });
  }

  return data.map((item) => item.product_id);
}

export async function isProductInWishlist(productId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("wishlist_items")
    .select("id")
    .eq("product_id", productId)
    .maybeSingle();

  if (error) {
    throw new AppError({
      message: "Failed to check product in wishlist.",
      code: ERROR_CODES.WISHLIST_FETCH_FAILED,
      cause: error,
    });
  }

  return data !== null;
}

export async function getWishlistProductCount() {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from("wishlist_items")
    .select("id", { count: "exact", head: true });

  if (error) {
    throw new AppError({
      message: "Failed to get wishlist products count.",
      code: ERROR_CODES.WISHLIST_FETCH_FAILED,
      cause: error,
    });
  }

  return count ?? 0;
}
