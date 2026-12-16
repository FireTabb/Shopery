import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { createClient } from "@/src/lib/supabase/server";
import { QueryData } from "@supabase/supabase-js";

const ORDER_ITEM_SELECT = `
    created_at,
    discount_percentage,
    id,
    order_id,
    product_id,
    product_image_alt,
    product_image_url,
    product_name,
    product_slug,
    quantity,
    unit_price
`;

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

const getOrderItemQuery = (supabase: SupabaseClient) =>
  supabase.from("order_items").select(ORDER_ITEM_SELECT);

export type DatabaseOrderItem = QueryData<ReturnType<typeof getOrderItemQuery>>[number];

export async function getOrderItems(orderId: string) {
  const supabase = await createClient();

  const { data, error } = await getOrderItemQuery(supabase).eq("order_id", orderId);

  if (error) {
    throw new AppError({
      message: "Failed to fetch order.",
      code: ERROR_CODES.ORDERS_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}
