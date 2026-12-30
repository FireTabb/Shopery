"use server";

import { revalidatePath } from "next/cache";

import { withActionResult } from "@/src/lib/errors/with-action-result";
import { AppError } from "@/src/lib/errors/app-error";
import type { ActionResult } from "@/src/lib/errors/action-result";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { createClient } from "@/src/lib/supabase/server";

import { editAccountSchema } from "../schema/edit-account-schema";

export async function updateProfileAction(values: unknown): Promise<ActionResult<string>> {
  const validation = editAccountSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  return withActionResult("UPDATE_PROFILE", async () => {
    const supabase = await createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) {
      throw new AppError({
        code: ERROR_CODES.AUTH_USER_FETCH_FAILED,
        message: "Failed to fetch authenticated user.",
        cause: userError,
      });
    }

    if (!user) {
      throw new AppError({
        code: ERROR_CODES.AUTH_USER_NOT_AUTHENTICATED,
        message: "User is not authenticated.",
      });
    }

    const { error } = await supabase
      .from("profiles")
      .update({
        first_name: validation.data.firstName,
        last_name: validation.data.lastName,
        phone: validation.data.phone,
      })
      .eq("id", user.id);

    if (error) {
      throw new AppError({
        code: ERROR_CODES.AUTH_PROFILE_UPDATE_FAILED,
        message: "Failed to update profile.",
        cause: error,
      });
    }

    revalidatePath("/profile/dashboard");
    revalidatePath("/", "layout");

    return "Profile updated successfully";
  });
}
