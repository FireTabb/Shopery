import "server-only";

import { createClient } from "@/src/lib/supabase/server";
import type { QueryData } from "@supabase/supabase-js";
import { setTimeout } from "timers";

const PRODUCT_SELECT = `
  id,
  name,
  slug,
  description,
  price,
  discount_percentage,
  stock_quantity,
  is_featured,
  created_at,
  category:categories (
    id,
    name,
    slug
  ),
  images:product_images (
    id,
    image_url,
    alt_text,
    display_order,
    is_primary
  )
`;

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

const productsQuery = (supabase: SupabaseClient) =>
  supabase.from("products").select(PRODUCT_SELECT);

type ProductsData = QueryData<ReturnType<typeof productsQuery>>;

export type DatabaseProduct = ProductsData[number];

export async function getProducts() {
  const supabase = await createClient();

  const { data, error } = await productsQuery(supabase)
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .order("display_order", {
      referencedTable: "product_images",
      ascending: true,
    });

  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (error) {
    console.error("Error fetching products:", error);
    throw new Error("Could not fetch products.");
  }

  return data;
}

export async function getFeaturedProducts() {
  const supabase = await createClient();

  await new Promise((resolve) => setTimeout(resolve, 3000));

  const { data, error } = await productsQuery(supabase)
    .eq("is_active", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching featured products:", error);
    throw new Error("Could not fetch featured products.");
  }

  return data;
}

export async function getProductBySlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await productsQuery(supabase)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    console.error("Error fetching product:", error);
    throw new Error("Could not fetch product.");
  }

  return data;
}
