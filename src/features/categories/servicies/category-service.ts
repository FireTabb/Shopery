import "server-only";

import { createClient } from "@/src/lib/supabase/server";
import type { QueryData } from "@supabase/supabase-js";

const CATEGORY_SELECT = `
  id,
  name,
  slug,
  description,
  image_url
`;

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

const categoryQuery = (supabase: SupabaseClient) =>
  supabase.from("categories").select(`${CATEGORY_SELECT},products(count)`);

type CategoryData = QueryData<ReturnType<typeof categoryQuery>>;

export type DatabaseCategory = CategoryData[number];

export type CategoryWithProductCount = DatabaseCategory & {
  productCount: number;
};

export async function getCategories() {
  const supabase = await createClient();

 await new Promise((resolve) => setTimeout(resolve, 3000));

  const { data, error } = await categoryQuery(supabase);

  if (error) {
    console.error("Error fetching categories:", error);
    throw new Error("Could not fetch categories.");
  }

  return data
    .map((category) => ({
      ...category,
      productCount: category.products[0]?.count ?? 0,
    }))
    .sort((a, b) => b.productCount - a.productCount);
}
