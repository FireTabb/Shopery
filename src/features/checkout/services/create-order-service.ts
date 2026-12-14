import "server-only";

import { createClient } from "@/src/lib/supabase/server";
import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";

import type { CheckoutFormValues } from "../schema/checkout-schema";

export async function createOrder(values: CheckoutFormValues) {
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("create_order", {
    p_first_name: values.firstName,
    p_last_name: values.lastName,
    p_company_name: values.companyName || "",
    p_street_address: values.streetAddress,
    p_country_region: values.country,
    p_state: values.city,
    p_zip_code: values.zipCode,
    p_email: values.email,
    p_phone: values.phone,
    p_order_notes: values.orderNotes || "",
    p_payment_method: values.paymentMethod,
  });

  if (error) {
    throw new AppError({
      code: ERROR_CODES.ORDER_CREATE_FAILED,
      message: "Failed to create order",
      cause: error,
    });
    console.error(error);
  }

  const order = data?.[0];

  if (!order) {
    throw new AppError({
      code: ERROR_CODES.ORDER_CREATE_FAILED,
      message: "Order creation returned no result",
    });
  }

  return order;
}
