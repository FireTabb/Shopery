import "server-only";

import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { createClient } from "@/src/lib/supabase/server";
import { QueryData } from "@supabase/supabase-js";

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

const cartSummaryQuery = (supabase: SupabaseClient) =>
  supabase.from("cart_items").select(`
      quantity,
      product:products (
        price,
        discount_percentage
      )
    `);

type CartData = QueryData<ReturnType<typeof cartSummaryQuery>>;

export type DatabaseCartSummary = CartData[number];

export async function getCartSummary() {
  const supabase = await createClient();

  const { data, error } = await cartSummaryQuery(supabase);

  if (error) {
    throw new AppError({
      message: "Failed to fetch cart summary.",
      code: ERROR_CODES.CART_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}
