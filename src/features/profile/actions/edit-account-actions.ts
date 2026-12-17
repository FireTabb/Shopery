"use server";

import { ActionResult } from "@/src/lib/errors/action-result";
import { editAccountSchema } from "../schema/edit-account-schema";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { createClient } from "@/src/lib/supabase/server";

export async function updateProfileAction(values: {
  firstName: string;
  lastName: string;
  phone: string;
}): Promise<ActionResult<string>> {
  const validation = editAccountSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return {
      success: false,
      error: { code: ERROR_CODES.AUTH_USER_NOT_AUTHENTICATED },
    };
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
    return {
      success: false,
      error: { code: ERROR_CODES.AUTH_PROFILE_UPDATE_FAILED },
    };
  }

  return {
    success: true,
    data: "Profile updated successfully",
  };
}
