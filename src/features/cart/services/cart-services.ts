import "server-only";

import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { createClient } from "@/src/lib/supabase/server";
import { QueryData } from "@supabase/supabase-js";

const CART_SELECT = `
  id,
  quantity,
  created_at,
  updated_at,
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

const cartQuery = (supabase: SupabaseClient) =>
  supabase.from("cart_items").select(CART_SELECT).order("created_at", { ascending: false });

type CartData = QueryData<ReturnType<typeof cartQuery>>;

export type DatabaseCartItem = CartData[number];

export async function getCartItems() {
  const supabase = await createClient();

  const { data, error } = await cartQuery(supabase);

  if (error) {
    throw new AppError({
      message: "Failed to fetch cart.",
      code: ERROR_CODES.CART_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}

export async function getCartProductIds() {
  const supabase = await createClient();

  const { data, error } = await supabase.from("cart_items").select("product_id");

  if (error) {
    throw new AppError({
      message: "Failed to fetch cart product IDs.",
      code: ERROR_CODES.CART_FETCH_FAILED,
      cause: error,
    });
  }

  return data.map((item) => item.product_id);
}

export async function getCartItem(productId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("product_id", productId)
    .maybeSingle();

  if (error) {
    throw new AppError({
      message: "Failed to check product in cart.",
      code: ERROR_CODES.CART_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}

export async function getCartItemsCount() {
  const supabase = await createClient();

  const { data, error } = await supabase.from("cart_items").select("quantity");

  if (error) {
    throw new AppError({
      message: "Failed to fetch cart.",
      code: ERROR_CODES.CART_FETCH_FAILED,
      cause: error,
    });
  }

  return data.reduce((total, item) => total + item.quantity, 0);
}
