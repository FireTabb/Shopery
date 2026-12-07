"use server";

import { createClient } from "@/src/lib/supabase/server";
import { registerSchema } from "@/src/features/auth/schemas/register-schema";
import { redirect } from "next/navigation";
import { loginSchema } from "@/src/features/auth/schemas/login-schema";
import { refresh } from "next/cache";

export async function registerAction(values: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}) {
  // 1. Validate input
  const validation = registerSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      message: "Invalid form data",
    };
  }

  const { firstName, lastName, email, password } = validation.data;

  // 2. Create Supabase client
  const supabase = await createClient();

  // 3. Register user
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

  // 4. Handle errors
  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  // 5. Return result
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
