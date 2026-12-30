import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { createClient } from "@/src/lib/supabase/server";
import { QueryData } from "@supabase/supabase-js";

const ORDERS_SELECT = `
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

const ORDERS_BASE_INFO_SELECT = `
      id,
      final_total,
      order_number,
      status,
      created_at,
      payment_status,
      order_items ( quantity )
    `;

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

const getOrdersQuery = (supabase: SupabaseClient) => supabase.from("orders").select(ORDERS_SELECT);

export type DatabaseOrder = QueryData<ReturnType<typeof getOrdersQuery>>[number];

const getOrderBaseInfoQuery = (supabase: SupabaseClient) =>
  supabase
    .from("orders")
    .select(ORDERS_BASE_INFO_SELECT)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });

type DatabaseOrderBaseInfoTypeData = QueryData<ReturnType<typeof getOrderBaseInfoQuery>>[number];
export type DatabaseOrderBaseInfo = Omit<DatabaseOrderBaseInfoTypeData, "order_items"> & {
  total_products: number;
};

// Fetch Orders base info
export async function getOrdersBaseInfo() {
  const supabase = await createClient();

  const { data, error } = await getOrderBaseInfoQuery(supabase);

  if (error) {
    throw new AppError({
      message: "Failed to fetch user orders",
      code: ERROR_CODES.ORDERS_FETCH_FAILED,
      cause: error,
    });
  }

  return data.map(({ order_items, ...order }) => ({
    ...order,
    total_products: (order_items ?? []).reduce((sum, item) => sum + (item.quantity ?? 0), 0),
  }));
}

export async function getOrder(orderNumer: string) {
  const supabase = await createClient();

  const { data, error } = await getOrdersQuery(supabase)
    .eq("order_number", orderNumer)
    .maybeSingle();

  if (error) {
    throw new AppError({
      message: "Failed to fetch order.",
      code: ERROR_CODES.ORDERS_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}
