"use server";

import { ActionResult } from "@/src/lib/errors/action-result";
import { checkoutSchema } from "../schema/checkout-schema";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { getCurrentUserResult } from "../../auth/services/get-current-user";
import { createOrder } from "../services/create-order-service";
import { processPayment } from "../services/process-payment-service";
import { revalidatePath } from "next/cache";
import { AppError } from "@/src/lib/errors/app-error";
import { withActionResult } from "@/src/lib/errors/with-action-result";

type CreateOrderResult = Awaited<ReturnType<typeof createOrder>>;

export async function createOrderAction(values: unknown): Promise<ActionResult<CreateOrderResult>> {
  const validation = checkoutSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  return withActionResult("CREATE_ORDER", async () => {
    const auth = await getCurrentUserResult();

    if (!auth.success) {
      throw new AppError({
        code: auth.error.code,
        message: "Failed to fetch authenticated user.",
      });
    }

    const order = await createOrder(validation.data);

    let result = order;

    if (validation.data.paymentMethod === "online") {
      const payment = await processPayment(order.order_id);

      result = {
        ...order,
        status: payment.status,
        payment_status: payment.payment_status,
      };
    }

    revalidatePath("/cart");

    return result;
  });
}
