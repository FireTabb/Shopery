"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/src/lib/supabase/server";
import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import type { ActionResult } from "@/src/lib/errors/action-result";

import { reviewSchema } from "../schema/review-schema";

export async function createReviewAction(values: unknown): Promise<ActionResult> {
  const validation = reviewSchema.safeParse(values);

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

  const { error } = await supabase.from("reviews").insert({
    user_id: user.id,
    product_id: validation.data.productId,
    rate: validation.data.rate,
    text: validation.data.text,
  });

  if (error) {
    throw new AppError({
      message: "Failed to create review.",
      cause: error,
      code: ERROR_CODES.REVIEW_CREATE_FAILED,
    });
  }

  revalidatePath("/products/[slug]", "page");

  return {
    success: true,
    data: undefined,
  };
}
