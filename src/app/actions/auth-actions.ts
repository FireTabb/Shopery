"use server";

import { createClient } from "@/src/lib/supabase/server";
import { registerSchema } from "@/src/features/auth/schemas/register-schema";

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
