"use server";

import { ActionResult } from "@/src/lib/errors/action-result";
import { cartSchema } from "../schema/cart-schema";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { AppError } from "@/src/lib/errors/app-error";
import { revalidatePath } from "next/cache";
import { getCurrentUserResult } from "../../auth/services/get-current-user";
import { createClient } from "@/src/lib/supabase/server";
import { withActionResult } from "@/src/lib/errors/with-action-result";

export async function removeFromCartAction(values: unknown): Promise<ActionResult> {
  const validation = cartSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  return withActionResult("REMOVE_FROM_CART", async () => {
    const auth = await getCurrentUserResult();

    if (!auth.success) {
      throw new AppError({
        code: auth.error.code,
        message: "Failed to fetch authenticated user.",
      });
    }

    const user = auth.data;
    const supabase = await createClient();

    const { error: removeError } = await supabase
      .from("cart_items")
      .delete()
      .eq("user_id", user.id)
      .eq("product_id", validation.data.productId);

    if (removeError) {
      throw new AppError({
        message: "Failed to remove product from cart.",
        cause: removeError,
        code: ERROR_CODES.CART_REMOVE_FAILED,
      });
    }

    revalidatePath("/cart");

    return undefined;
  });
}
