import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { createClient } from "@/src/lib/supabase/server";

export async function getCurrentUser() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    return null;
  }

  return user;
}

export async function getCurrentUserResult() {
  const user = await getCurrentUser();

  if (!user) {
    console.error("user not found");
    return {
      success: false as const,
      error: {
        code: ERROR_CODES.AUTH_USER_NOT_AUTHENTICATED,
      },
    };
  }

  return {
    success: true as const,
    data: user,
  };
}
