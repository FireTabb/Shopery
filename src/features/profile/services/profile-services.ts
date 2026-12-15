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

export type DatabaseTag = QueryData<ReturnType<typeof getProfileQuery>>;

// Fetch profile
export async function getProfile() {
  const supabase = await createClient();
  const { data, error } = await getProfileQuery(supabase);

  if (error) {
    throw new AppError({
      message: "Failed to fetch user profile",
      code: ERROR_CODES.PROFILE_FETCH_FAILED,
      cause: error,
    });
  }

  return data[0];
}
