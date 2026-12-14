"use server";

import { ActionResult } from "@/src/lib/errors/action-result";
import { checkoutSchema } from "../schema/checkout-schema";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { getCurrentUserResult } from "../../auth/services/get-current-user";
import { createOrder } from "../services/create-order-service";
import { processPayment } from "../services/process-payment-service";
import { revalidatePath } from "next/cache";
import { AppError } from "@/src/lib/errors/app-error";

type CreateOrderResult = Awaited<ReturnType<typeof createOrder>>;

export async function createOrderAction(values: unknown): Promise<ActionResult<CreateOrderResult>> {
  const validation = checkoutSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  const auth = await getCurrentUserResult();

  if (!auth.success) {
    return {
      success: false,
      error: auth.error,
    };
  }

  try {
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

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    if (error instanceof AppError) {
      return {
        success: false,
        error: {
          code: error.code,
        },
      };
    }

    console.error("Unexpected error in createOrderAction:", error);

    return {
      success: false,
      error: {
        code: ERROR_CODES.INTERNAL_SERVER_ERROR,
      },
    };
  }
}
