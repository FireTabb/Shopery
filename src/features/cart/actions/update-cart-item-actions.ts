"use server";

import { ActionResult } from "@/src/lib/errors/action-result";
import { cartSchema } from "../schema/cart-schema";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { AppError } from "@/src/lib/errors/app-error";
import { revalidatePath } from "next/cache";
import { getCurrentUserResult } from "../../auth/services/get-current-user";
import { createClient } from "@/src/lib/supabase/server";
import { withActionResult } from "@/src/lib/errors/with-action-result";

export async function increaseCartItemAction(values: unknown): Promise<ActionResult> {
  const validation = cartSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  return withActionResult("INCREASE_CART_ITEM", async () => {
    const auth = await getCurrentUserResult();

    if (!auth.success) {
      throw new AppError({
        code: auth.error.code,
        message: "Failed to fetch authenticated user.",
      });
    }

    const user = auth.data;
    const supabase = await createClient();

    const { data: cartItem, error: cartError } = await supabase
      .from("cart_items")
      .select(
        `
        id,
        quantity,
        product:products (
          id,
          stock_quantity,
          is_active
        )
      `,
      )
      .eq("user_id", user.id)
      .eq("product_id", validation.data.productId)
      .maybeSingle();

    if (cartError) {
      throw new AppError({
        message: "Failed to fetch cart item.",
        cause: cartError,
        code: ERROR_CODES.CART_FETCH_FAILED,
      });
    }

    if (!cartItem) {
      throw new AppError({
        message: "Cart item not found.",
        code: ERROR_CODES.CART_PRODUCT_NOT_FOUND,
      });
    }

    if (
      !cartItem.product ||
      !cartItem.product.is_active ||
      cartItem.product.stock_quantity < cartItem.quantity + 1
    ) {
      throw new AppError({
        message: "Product is unavailable or has insufficient stock.",
        code: ERROR_CODES.PRODUCT_UNAVAILABLE,
      });
    }

    const { error: increaseError } = await supabase
      .from("cart_items")
      .update({
        quantity: cartItem.quantity + 1,
      })
      .eq("id", cartItem.id)
      .eq("user_id", user.id);

    if (increaseError) {
      throw new AppError({
        message: "Failed to increase cart item quantity.",
        cause: increaseError,
        code: ERROR_CODES.CART_UPDATE_FAILED,
      });
    }

    revalidatePath("/cart");

    return undefined;
  });
}

export async function decreaseCartItemAction(values: unknown): Promise<ActionResult> {
  const validation = cartSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  return withActionResult("DECREASE_CART_ITEM", async () => {
    const auth = await getCurrentUserResult();

    if (!auth.success) {
      throw new AppError({
        code: auth.error.code,
        message: "Failed to fetch authenticated user.",
      });
    }

    const user = auth.data;
    const supabase = await createClient();

    const { data: cartItem, error: cartError } = await supabase
      .from("cart_items")
      .select(
        `
        id,
        quantity,
        product:products (
          id,
          stock_quantity,
          is_active
        )
      `,
      )
      .eq("user_id", user.id)
      .eq("product_id", validation.data.productId)
      .maybeSingle();

    if (cartError) {
      throw new AppError({
        message: "Failed to fetch cart item.",
        cause: cartError,
        code: ERROR_CODES.CART_FETCH_FAILED,
      });
    }

    if (!cartItem) {
      throw new AppError({
        message: "Cart item not found.",
        code: ERROR_CODES.CART_PRODUCT_NOT_FOUND,
      });
    }

    if (!cartItem.product || !cartItem.product.is_active) {
      throw new AppError({
        message: "Product is unavailable.",
        code: ERROR_CODES.PRODUCT_UNAVAILABLE,
      });
    }

    if (cartItem.quantity === 1) {
      const { error: deleteError } = await supabase
        .from("cart_items")
        .delete()
        .eq("id", cartItem.id)
        .eq("user_id", user.id);

      if (deleteError) {
        throw new AppError({
          message: "Failed to remove cart item.",
          cause: deleteError,
          code: ERROR_CODES.CART_REMOVE_FAILED,
        });
      }
    } else {
      const { error: decreaseError } = await supabase
        .from("cart_items")
        .update({
          quantity: cartItem.quantity - 1,
        })
        .eq("id", cartItem.id)
        .eq("user_id", user.id);

      if (decreaseError) {
        throw new AppError({
          message: "Failed to decrease cart item quantity.",
          cause: decreaseError,
          code: ERROR_CODES.CART_UPDATE_FAILED,
        });
      }
    }

    revalidatePath("/cart");

    return undefined;
  });
}
