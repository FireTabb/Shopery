"use server";

import { createClient } from "@/src/lib/supabase/server";
import { registerSchema } from "@/src/features/auth/schemas/register-schema";
import { redirect } from "next/navigation";
import { loginSchema } from "@/src/features/auth/schemas/login-schema";
import { forgotPasswordSchema } from "@/src/features/auth/schemas/forgot-password-schema";
import { resetPasswordSchema } from "@/src/features/auth/schemas/reset-password-schema";
import { cookies } from "next/headers";

export async function registerAction(values: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}) {
  const validation = registerSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      message: "Invalid form data",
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
      message: error.message,
    };
  }

  return {
    success: true,
    message: "Please check your email to confirm your account.",
  };
}

export async function signOutAction() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(error.message);
  }

  redirect("/");
}

export async function signInAction(values: { email: string; password: string }) {
  const validation = loginSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      message: "Invalid form data",
    };
  }

  const { email, password } = validation.data;

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return {
      success: false,
      message: "Invalid Email or Password",
    };
  }

  return {
    success: true,
    message: "Login successful",
  };
}

export async function forgotPasswordAction(values: { email: string }) {
  const validation = forgotPasswordSchema.safeParse(values);
  if (!validation.success) {
    return {
      success: false,
      message: "Invalid email",
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(validation.data.email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/confirm?next=/reset-password`,
  });

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: "If an account exists with this email, you will receive a password reset link.",
  };
}

export async function resetPasswordAction(values: { password: string }) {
  const validation = resetPasswordSchema.safeParse(values);
  if (!validation.success) {
    return {
      success: false,
      message: "Invalid form data",
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.updateUser({ password: validation.data.password });

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  const cookieStore = await cookies();
  cookieStore.delete("password_recovery");
  return {
    success: true,
    message: "Password updated successfully",
  };
}
