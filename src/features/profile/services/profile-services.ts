import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { createClient } from "@/src/lib/supabase/server";
import { QueryData } from "@supabase/supabase-js";

const PROFILE_SELECT = `
    id,
    first_name,
    last_name,
    phone,
    created_at,
    updated_at
`;

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

const getProfileQuery = (supabase: SupabaseClient) =>
  supabase.from("profiles").select(PROFILE_SELECT);

export type DatabaseProfile = QueryData<ReturnType<typeof getProfileQuery>>[number];

// Fetch profile
export async function getProfile() {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new AppError({
      message: "Failed to fetch user profile.",
      code: ERROR_CODES.AUTH_USER_NOT_AUTHENTICATED,
      cause: userError,
    });
  }

  const { data, error } = await getProfileQuery(supabase).eq("id", user.id).single();

  if (error) {
    throw new AppError({
      message: "Failed to fetch user profile.",
      code: ERROR_CODES.FEATURED_PRODUCT_FETCH_FAILEDD,
      cause: error,
    });
  }

  return data;
}
