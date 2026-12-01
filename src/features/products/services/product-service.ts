import "server-only";

import { createClient } from "@/src/lib/supabase/server";
import type { QueryData } from "@supabase/supabase-js";
import { ProductSearchParams } from "../types/product-filters";
import { getCategoryIdBySlug } from "../../categories/servicies/category-service";
import { getBrandIdByName } from "../../brands/servicies/brand-service";
import { getTagIdByNames } from "../../tags/servicies/tag-service";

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
  brand:brands (
    id,
    name
  ),
  product_tags (
    tag:tags (
      id,
      name
    )
  ),
  matching_tags:product_tags!inner (
  tag_id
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

export async function getProducts(filters?: ProductSearchParams) {
  const supabase = await createClient();

  let query = productsQuery(supabase).eq("is_active", true);

  if (filters?.category) {
    const categoryId = await getCategoryIdBySlug(filters?.category);
    query = query.eq("category_id", categoryId[0].id);
  }

  if (filters?.tags && filters?.tags.length > 0) {
    const tagIds = await getTagIdByNames(filters.tags);
    if (tagIds.length === 0) {
      return [];
    }
    console.log('tag idsssssssssssssss : ' , tagIds)
    query = query.in("matching_tags.tag_id", tagIds);
  }

  if (filters?.brand) {
    const brandId = await getBrandIdByName(filters?.brand);
    query = query.eq("brand_id", brandId[0].id);
  }
  if (filters?.maxPrice !== undefined) {
    query = query.lte("price", filters.maxPrice);
  }
  if (filters?.minPrice !== undefined) {
    query = query.gte("price", filters.minPrice);
  }
  // if (filters?.rate) {
  //     query = query.gte("", filters.minPrice);
  // }
  switch (filters?.sort) {
    case "price-asc":
      query = query.order("price", { ascending: true });
      break;
    case "price-desc":
      query = query.order("price", { ascending: false });
      break;
    case "date-latest":
      query = query.order("created_at", { ascending: false });
      break;
    case "date-oldest":
      query = query.order("created_at", { ascending: true });
      break;
  }

  // Default ordering
  query = query.order("display_order", {
    referencedTable: "product_images",
    ascending: true,
  });

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching products:", error);
    throw new Error("Could not fetch products.");
  }

  return data;
}

export async function getFeaturedProducts() {
  const supabase = await createClient();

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

export async function getProductById(id: string) {
  const supabase = await createClient();

  const { data, error } = await productsQuery(supabase)
    .eq("id", id)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    console.error("Error fetching product:", error);
    throw new Error("Could not fetch product.");
  }

  return data;
}
