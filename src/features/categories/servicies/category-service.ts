import "server-only";

import { createClient } from "@/src/lib/supabase/server";
import type { QueryData } from "@supabase/supabase-js";
import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";

// Shared category columns
const CATEGORY_SELECT = `
  id,
  name,
  slug,
  description,
  image_url
`;

// Category columns with related products count
const CATEGORY_WITH_COUNT_SELECT = `
  ${CATEGORY_SELECT},
  products(count)
`;

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

// Category queries
const getCategoryQuery = (supabase: SupabaseClient) =>
  supabase.from("categories").select(CATEGORY_SELECT);

const getCategoryWithCountQuery = (supabase: SupabaseClient) =>
  supabase.from("categories").select(CATEGORY_WITH_COUNT_SELECT);

// Database types inferred from queries
export type DatabaseCategory = QueryData<ReturnType<typeof getCategoryQuery>>[number];

type DatabaseCategoryWithCount = QueryData<ReturnType<typeof getCategoryWithCountQuery>>[number];

// Transformed category type
export type CategoryWithProductCount = Omit<DatabaseCategoryWithCount, "products"> & {
  productCount: number;
};

// Fetch categories without product count
export async function getCategories() {
  const supabase = await createClient();

  const { data, error } = await getCategoryQuery(supabase);

  if (error) {
    throw new AppError({
      message: "Failed to fetch categories.",
      code: ERROR_CODES.CATEGORY_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}

// Fetch categories with product count, sorted by product count
export async function getCategoriesWithProductCount() {
  const supabase = await createClient();

  const { data, error } = await getCategoryWithCountQuery(supabase);

  if (error) {
    throw new AppError({
      message: "Failed to fetch top categories with products count.",
      code: ERROR_CODES.TOP_CATEGORY_FETCH_FAILED,
      cause: error,
    });
  }

  return data
    .map(({ products, ...category }) => ({
      ...category,
      productCount: products[0]?.count ?? 0,
    }))
    .sort((a, b) => b.productCount - a.productCount);
}

export async function getCategoryIdBySlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase.from("categories").select("id").eq("slug", slug);

  if (error) {
    throw new AppError({
      message: "Failed to fetch category id.",
      code: ERROR_CODES.CATEGORY_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}
