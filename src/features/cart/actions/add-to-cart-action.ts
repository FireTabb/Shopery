"use server";

import { ActionResult } from "@/src/lib/errors/action-result";
import { cartSchema } from "../schema/cart-schema";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { AppError } from "@/src/lib/errors/app-error";
import { revalidatePath } from "next/cache";
import { getCurrentUserResult } from "../../auth/services/get-current-user";
import { createClient } from "@/src/lib/supabase/server";
import { withActionResult } from "@/src/lib/errors/with-action-result";

export async function addToCartAction(values: unknown): Promise<ActionResult> {
  const validation = cartSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  return withActionResult("ADD_TO_CART", async () => {
    const auth = await getCurrentUserResult();

    if (!auth.success) {
      throw new AppError({
        code: auth.error.code,
        message: "Failed to fetch authenticated user.",
      });
    }

    const user = auth.data;

    const supabase = await createClient();

    const { data: product, error: productError } = await supabase
      .from("products")
      .select("id, stock_quantity")
      .eq("id", validation.data.productId)
      .eq("is_active", true)
      .maybeSingle();

    if (productError) {
      throw new AppError({
        message: "Failed to fetch product.",
        cause: productError,
        code: ERROR_CODES.PRODUCT_FETCH_FAILED,
      });
    }

    if (!product || product.stock_quantity < 1) {
      throw new AppError({
        code: ERROR_CODES.PRODUCT_OUT_OF_STOCK,
        message: "Product is unavailable or out of stock.",
      });
    }

    const { error: insertError } = await supabase.from("cart_items").insert({
      user_id: user.id,
      product_id: product.id,
      quantity: 1,
    });

    if (
      insertError?.code === "23505" &&
      insertError.message.includes("cart_items_user_product_unique")
    ) {
      return undefined;
    }

    if (insertError) {
      throw new AppError({
        message: "Failed to add product to cart.",
        cause: insertError,
        code: ERROR_CODES.CART_ADD_FAILED,
      });
    }

    revalidatePath("/cart");

    return undefined;
  });
}
