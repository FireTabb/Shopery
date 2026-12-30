"use server";

import { createClient } from "@/src/lib/supabase/server";
import { createAdminClient } from "@/src/lib/supabase/admin";

import { registerSchema } from "@/src/features/auth/schemas/register-schema";
import { loginSchema } from "@/src/features/auth/schemas/login-schema";
import { forgotPasswordSchema } from "@/src/features/auth/schemas/forgot-password-schema";
import { resetPasswordSchema } from "@/src/features/auth/schemas/reset-password-schema";

import type { ActionResult } from "@/src/lib/errors/action-result";
import { AppError } from "@/src/lib/errors/app-error";
import { withActionResult } from "@/src/lib/errors/with-action-result";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";

import { redirect } from "next/navigation";

export async function registerAction(values: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}): Promise<ActionResult<string>> {
  const validation = registerSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  return withActionResult("REGISTER", async () => {
    const { firstName, lastName, email, password } = validation.data;

    const supabase = await createClient();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/confirm`,
      },
    });

    if (error || !data.user) {
      throw new AppError({
        code: ERROR_CODES.AUTH_USER_REGISTER_FAILED,
        message: "Failed to register user.",
        cause: error,
      });
    }

    const admin = createAdminClient();

    const { error: profileError } = await admin
      .from("profiles")
      .update({
        first_name: firstName,
        last_name: lastName,
      })
      .eq("id", data.user.id)
      .select("id")
      .single();

    if (profileError) {
      throw new AppError({
        code: ERROR_CODES.PROFILE_CREATE_FAILED,
        message: "Failed to update user profile after registration.",
        cause: profileError,
      });
    }

    return "Please check your email to confirm your account.";
  });
}

export async function signOutAction(): Promise<ActionResult> {
  return withActionResult("SIGN_OUT", async () => {
    const supabase = await createClient();

    const { error } = await supabase.auth.signOut();

    if (error) {
      throw new AppError({
        code: ERROR_CODES.AUTH_USER_SIGN_OUT_FAILED,
        message: "Failed to sign out user.",
        cause: error,
      });
    }

    redirect("/");
  });
}

export async function signInAction(values: {
  email: string;
  password: string;
}): Promise<ActionResult<string>> {
  const validation = loginSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  return withActionResult("SIGN_IN", async () => {
    const { email, password } = validation.data;

    const supabase = await createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new AppError({
        code: ERROR_CODES.AUTH_USER_LOGIN_FAILED,
        message: "Failed to sign in user.",
        cause: error,
      });
    }

    return "Login successful";
  });
}

export async function forgotPasswordAction(values: {
  email: string;
}): Promise<ActionResult<string>> {
  const validation = forgotPasswordSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  return withActionResult("FORGOT_PASSWORD", async () => {
    const supabase = await createClient();

    const { error } = await supabase.auth.resetPasswordForEmail(validation.data.email, {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/confirm?next=/reset-password`,
    });

    if (error) {
      throw new AppError({
        code: ERROR_CODES.AUTH_PASSWORD_RESET_EMAIL_FAILED,
        message: "Failed to send password reset email.",
        cause: error,
      });
    }

    return "If an account exists with this email, you will receive a password reset link.";
  });
}

export async function resetPasswordAction(values: {
  password: string;
}): Promise<ActionResult<string>> {
  const validation = resetPasswordSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT },
    };
  }

  return withActionResult("RESET_PASSWORD", async () => {
    const supabase = await createClient();

    const { error } = await supabase.auth.updateUser({
      password: validation.data.password,
    });

    if (error) {
      throw new AppError({
        code: ERROR_CODES.AUTH_PASSWORD_UPDATE_FAILED,
        message: "Failed to update user password.",
        cause: error,
      });
    }

    return "Password updated successfully";
  });
}
