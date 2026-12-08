"use server";

import { createClient } from "@/src/lib/supabase/server";
import { registerSchema } from "@/src/features/auth/schemas/register-schema";
import { loginSchema } from "@/src/features/auth/schemas/login-schema";
import { forgotPasswordSchema } from "@/src/features/auth/schemas/forgot-password-schema";
import { resetPasswordSchema } from "@/src/features/auth/schemas/reset-password-schema";
import type { ActionResult } from "@/src/lib/errors/action-result";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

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

  const { firstName, lastName, email, password } = validation.data;

  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        first_name: firstName,
        last_name: lastName,
      },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/confirm`,
    },
  });

  if (error) {
    return {
      success: false,
      error: { code: ERROR_CODES.AUTH_USER_REGISTER_FAILED },
    };
  }

  return {
    success: true,
    data: "Please check your email to confirm your account.",
  };
}

export async function signOutAction(): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    return {
      success: false,
      error: { code: ERROR_CODES.AUTH_USER_SIGN_OUT_FAILED },
    };
  }

  redirect("/");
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

  const { email, password } = validation.data;

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return {
      success: false,
      error: { code: ERROR_CODES.AUTH_USER_LOGIN_FAILED },
    };
  }

  return {
    success: true,
    data: "Login successful",
  };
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

  const supabase = await createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(validation.data.email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/confirm?next=/reset-password`,
  });

  if (error) {
    return {
      success: false,
      error: { code: ERROR_CODES.AUTH_PASSWORD_RESET_EMAIL_FAILED },
    };
  }

  return {
    success: true,
    data: "If an account exists with this email, you will receive a password reset link.",
  };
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

  const supabase = await createClient();

  const { error } = await supabase.auth.updateUser({
    password: validation.data.password,
  });

  if (error) {
    return {
      success: false,
      error: { code: ERROR_CODES.AUTH_PASSWORD_UPDATE_FAILED },
    };
  }

  const cookieStore = await cookies();
  cookieStore.delete("password_recovery");

  return {
    success: true,
    data: "Password updated successfully",
  };
}
