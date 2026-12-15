import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { createClient } from "@/src/lib/supabase/server";
import { QueryData } from "@supabase/supabase-js";

const Orders_SELECT = `
    company_name,
    country_region,
    created_at,
    discount_amount,
    email,
    final_total,
    first_name,
    id,
    inventory_deducted_at,
    inventory_restored_at,
    last_name,
    order_notes,
    order_number,
    original_total,
    payment_method,
    payment_status,
    phone,
    shipping_amount,
    state,
    status,
    street_address,
    subtotal,
    updated_at,
    user_id,
    zip_code
`;

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

const getOrdersQuery = (supabase: SupabaseClient) => supabase.from("orders").select(Orders_SELECT);

export type DatabaseTag = QueryData<ReturnType<typeof getOrdersQuery>>[number];

// Fetch Orders base info
export async function getOrdersBaseInfo() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("orders")
    .select(`
      final_total,
      order_number,
      status,
      created_at,
      order_items ( quantity )
    `);

  if (error) {
    throw new AppError({
      message: "Failed to fetch user orders",
      code: ERROR_CODES.ORDERS_FETCH_FAILED,
      cause: error,
    });
  }

  return data.map(({ order_items, ...order }) => ({
    ...order,
    total_products: (order_items ?? []).reduce(
      (sum, item) => sum + (item.quantity ?? 0),
      0
    ),
  }));
}

// export async function getOrderProductsCount(orderId: string) {
//   const supabase = await createClient();

//   const { data, error } = await supabase
//     .from("order_items")
//     .select("quantity.sum()")
//     .eq("order_id", orderId);

//   if (error) {
//     throw new AppError({
//       message: "Failed to fetch cart.",
//       code: ERROR_CODES.CART_FETCH_FAILED,
//       cause: error,
//     });
//   }

//   return data[0].sum;
// }
