import "server-only";

import { createClient } from "@/src/lib/supabase/server";
import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";

export async function processPayment(orderId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("process_payment", {
    p_order_id: orderId,
  });

  if (error) {
    throw new AppError({
      code: ERROR_CODES.PAYMENT_PROCESS_FAILED,
      message: "Failed to process payment.",
      cause: error,
    });
  }

  const result = data?.[0];

  if (!result) {
    throw new AppError({
      code: ERROR_CODES.PAYMENT_PROCESS_FAILED,
      message: "Payment processing returned no result.",
    });
  }

  return result;
}
