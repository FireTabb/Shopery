import "server-only";

import { createClient } from "@/src/lib/supabase/server";
import type { QueryData } from "@supabase/supabase-js";
import { ProductSearchParams } from "../schemas/product-filters-schema";
import { getCategoryIdBySlug } from "../../categories/servicies/category-service";
import { getBrandIdByName } from "../../brands/servicies/brand-service";
import { getTagIdByNames } from "../../tags/servicies/tag-service";
import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";

const PRODUCT_SELECT = `
  id,
  name,
  slug,
  description,
  full_description,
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
  ),
  review_stats:product_review_stats (
    average_rating,
    review_count
  )
`;

export const PAGE_SIZE = 12;

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

const productsQuery = (supabase: SupabaseClient) =>
  supabase.from("products").select(PRODUCT_SELECT, { count: "exact" });

type ProductsData = QueryData<ReturnType<typeof productsQuery>>;

export type DatabaseProduct = ProductsData[number];

const escapeLikePattern = (value: string) => value.replace(/[\\%_]/g, "\\$&");
const escapeFilterValue = (value: string) => value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

export async function getProducts(filters?: ProductSearchParams) {
  const supabase = await createClient();

  let query = productsQuery(supabase).eq("is_active", true);

  const page = Math.max(1, filters?.page ?? 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  if (filters?.search) {
    const search = escapeFilterValue(escapeLikePattern(filters.search.trim()));

    if (search) {
      query = query.or(`name.ilike."%${search}%",slug.ilike."%${search}%"`);
    }
  }

  if (filters?.featured) {
    query = query.eq("is_featured", true);
  }

  if (filters?.category) {
    const categoryId = await getCategoryIdBySlug(filters?.category);
    if (categoryId.length === 0) {
      return { products: [], totalCount: 0, invalidPage: false };
    }
    query = query.eq("category_id", categoryId[0].id);
  }

  if (filters?.tags && filters?.tags.length > 0) {
    const tagIds = await getTagIdByNames(filters.tags);
    if (tagIds.length === 0) {
      return { products: [], totalCount: 0, invalidPage: false };
    }
    query = query.in("matching_tags.tag_id", tagIds);
  }

  if (filters?.brand) {
    const brandId = await getBrandIdByName(filters?.brand);
    if (brandId.length === 0) {
      return { products: [], totalCount: 0, invalidPage: false };
    }
    query = query.eq("brand_id", brandId[0].id);
  }
  if (filters?.maxPrice !== undefined) {
    query = query.lte("price", filters.maxPrice);
  }
  if (filters?.minPrice !== undefined) {
    query = query.gte("price", filters.minPrice);
  }
  switch (filters?.sort) {
    case "price-asc":
      query = query.order("price", { ascending: true }).order("id", { ascending: true });
      break;
    case "price-desc":
      query = query.order("price", { ascending: false }).order("id", { ascending: true });
      break;
    case "date-latest":
      query = query.order("created_at", { ascending: false }).order("id", { ascending: true });
      break;
    case "date-oldest":
      query = query.order("created_at", { ascending: true }).order("id", { ascending: true });
      break;
  }

  // Default ordering
  query = query.order("created_at", { ascending: false }).order("id", { ascending: true });

  // Default image ordering
  query = query.order("display_order", {
    referencedTable: "product_images",
    ascending: true,
  });

  query = query.range(from, to);
  const { data, error, count } = await query;

  if (error?.code === "PGRST103") {
    return {
      products: [],
      totalCount: 0,
      invalidPage: true,
    };
  }

  if (error) {
    throw new AppError({
      message: "Failed to fetch product.",
      code: ERROR_CODES.PRODUCT_FETCH_FAILED,
      cause: error,
    });
  }

  return {
    products: data ?? [],
    totalCount: count ?? 0,
    invalidPage: false,
  };
}

// featured products
export async function getFeaturedProducts() {
  const supabase = await createClient();

  const { data, error } = await productsQuery(supabase)
    .eq("is_active", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false });
  if (error) {
    throw new AppError({
      message: "Failed to fetch featured products.",
      code: ERROR_CODES.FEATURED_PRODUCT_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}

// product id by slug
export async function getProductBySlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await productsQuery(supabase)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    throw new AppError({
      message: "Failed to fetch product.",
      code: ERROR_CODES.PRODUCT_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}

// single product by id
export async function getProductById(id: string) {
  const supabase = await createClient();

  const { data, error } = await productsQuery(supabase)
    .eq("id", id)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    throw new AppError({
      message: "Failed to fetch product.",
      code: ERROR_CODES.PRODUCT_FETCH_FAILED,
      cause: error,
    });
  }

  return data;
}

export async function getTopSellingProducts() {
  const supabase = await createClient();

  const { data: topProducts, error: topProductsError } = await supabase.rpc(
    "get_top_selling_products",
    {
      product_limit: 8,
    },
  );

  if (topProductsError) {
    throw new AppError({
      message: "Failed to fetch top selling products.",
      code: ERROR_CODES.PRODUCT_FETCH_FAILED,
      cause: topProductsError,
    });
  }

  if (!topProducts?.length) return [];

  const productIds = topProducts.map((item) => item.product_id);

  const { data, error } = await productsQuery(supabase).eq("is_active", true).in("id", productIds);

  if (error) {
    throw new AppError({
      message: "Failed to fetch top selling products.",
      code: ERROR_CODES.PRODUCT_FETCH_FAILED,
      cause: error,
    });
  }

  return productIds
    .map((id) => data?.find((product) => product.id === id))
    .filter((product) => product !== undefined);
}
