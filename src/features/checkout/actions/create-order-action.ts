"use server";

import { ActionResult } from "next/dist/shared/lib/app-router-types";
import { checkoutSchema } from "../schema/checkout-schema";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { getCurrentUserResult } from "../../auth/services/get-current-user";
import { createOrder } from "../services/create-order-service";
import { revalidatePath } from "next/cache";

export async function createOrderAction(values: unknown): Promise<ActionResult> {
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

  const order = await createOrder(validation.data);

  revalidatePath("/cart");

  return {
    sucess: true,
    data: order,
  };
}
