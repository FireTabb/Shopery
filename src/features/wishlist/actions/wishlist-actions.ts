"use server";

import { ActionResult } from "@/src/lib/errors/action-result";
import { wishlistSchema } from "../schema/wishlist-schema";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { createClient } from "@/src/lib/supabase/server";
import { AppError } from "@/src/lib/errors/app-error";
import { revalidatePath } from "next/cache";

export async function addToWishlistAction(values: unknown): Promise<ActionResult> {
  const validation = wishlistSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) {
    throw new AppError({
      code: ERROR_CODES.AUTH_USER_FETCH_FAILED,
      message: "Failed to fetch authenticated user.",
      cause: authError,
    });
  }

  if (!user) {
    return {
      success: false,
      error: { code: ERROR_CODES.AUTH_USER_NOT_AUTHENTICATED },
    };
  }

  const { error } = await supabase.from("wishlist_items").insert({
    user_id: user.id,
    product_id: validation.data.productId,
  });

  // Product already exists in wishlist
  if (error?.code === "23505") {
    return {
      success: true,
      data: undefined,
    };
  }

  if (error) {
    throw new AppError({
      message: "Failed to add product to wishlist.",
      cause: error,
      code: ERROR_CODES.WISHLIST_ADD_FAILED,
    });
  }

  revalidatePath("/wishlist");

  return {
    success: true,
    data: undefined,
  };
}

export async function removeFromWishlistAction(values: unknown): Promise<ActionResult> {
  const validation = wishlistSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false, 
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) {
    throw new AppError({
      code: ERROR_CODES.AUTH_USER_FETCH_FAILED,
      message: "Failed to fetch authenticated user.",
      cause: authError,
    });
  }

  if (!user) {
    return {
      success: false,
      error: { code: ERROR_CODES.AUTH_USER_NOT_AUTHENTICATED },
    };
  }

  const { error } = await supabase
    .from("wishlist_items")
    .delete()
    .eq("user_id", user.id)
    .eq("product_id", validation.data.productId);

  if (error) {
    throw new AppError({
      message: "Failed to remove product from wishlist.",
      code: ERROR_CODES.WISHLIST_REMOVE_FAILED,
      cause: error,
    });
  }

  revalidatePath("/wishlist");

  return {
    success: true,
    data: undefined,
  };
}
