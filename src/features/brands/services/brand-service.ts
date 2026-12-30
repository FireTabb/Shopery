import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";
import { createClient } from "@/src/lib/supabase/server";
import { QueryData } from "@supabase/supabase-js";

const BRAND_SELECT = `
    id,
    name,
    created_at
`;

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

const getBrandQuery = (supabase: SupabaseClient) => supabase.from("brands").select(BRAND_SELECT);

export type DatabaseBrand = QueryData<ReturnType<typeof getBrandQuery>>[number];

// Fetch brands
export async function getBrands() {
  const supabase = await createClient();

  const { data, error } = await getBrandQuery(supabase);

  if (error) {
    throw new AppError({
      message: "Failed to fetch brands",
      code: ERROR_CODES.BRAND_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}

// Fetch brands with name
export async function getBrandIdByName(name: string) {
  const supabase = await createClient();

  const { data, error } = await supabase.from("brands").select("id").eq("name", name);

  if (error) {
    throw new AppError({
      message: "Failed to fetch brand id",
      code: ERROR_CODES.BRAND_ID_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}
