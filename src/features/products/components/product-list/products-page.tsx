import FilterPanel from "./filter-panel/filter-panel";
import ProductsGrid from "./products-grid";
import { getProducts, PAGE_SIZE } from "../../services/product-service";
import { Product } from "../../types/product";
import { mapProduct } from "../../mapper/product.mapper";
import ProductsPagination from "../products-pagination";
import {
  productFiltersSchema,
  ProductSearchParams,
} from "@/src/features/products/schemas/product-filters-schema";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import Link from "next/link";

import { getCartProductIds } from "@/src/features/cart/services/cart-services";
import { getWishlistProductIds } from "@/src/features/wishlist/services/wishlist-service";

type ProductsPageProps = {
  searchParams: Promise<ProductSearchParams>;
};

async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;

  const result = productFiltersSchema.safeParse(params);

  if (!result.success) {
    return (
      <section className="wrapper">
        <FilterPanel foundProductsCount={0} params={params} />
        <p>Invalid filters. Please check your search parameters.</p>
      </section>
    );
  }

  const filter = result.data;

  const selectedTags = Array.isArray(filter.tags) ? filter.tags : filter.tags ? [filter.tags] : [];

  let databaseProducts;
  let totalCount;
  let invalidPage;
  let wishlistProductIds: string[] = [];
  let cartProductIds: string[] = [];

  try {
    const result = await getProducts({
      search: filter.search,
      tags: selectedTags,
      category: filter.category,
      brand: filter.brand,
      minPrice: filter.minPrice,
      maxPrice: filter.maxPrice,
      sort: filter.sort,
      page: filter.page ?? 1,
      featured: filter.featured,
    });

    databaseProducts = result.products;
    totalCount = result.totalCount;
    invalidPage = result.invalidPage;

    if (databaseProducts.length > 0) {
      [wishlistProductIds, cartProductIds] = await Promise.all([
        getWishlistProductIds(),
        getCartProductIds(),
      ]);
    }
  } catch (error) {
    if (error instanceof AppError) {
      return (
        <section className="wrapper">
          <FilterPanel foundProductsCount={0} params={filter} />

          <div className="py-6 md:py-10 text-center">
            <p className="text-red-500">{getErrorMessage(error.code)}</p>

            <Link href="/products" className="text-primary underline mt-2 inline-block">
              Clear filters
            </Link>
          </div>
        </section>
      );
    }

    throw error;
  }

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const products: Product[] = databaseProducts.map((databaseProduct) =>
    mapProduct(databaseProduct),
  );

  return (
    <section className="wrapper">
      <FilterPanel foundProductsCount={totalCount} params={filter} />

      {databaseProducts.length === 0 ? (
        <div className="w-full py-6 md:py-10 text-center bgs">
          <p>No product found</p>
        </div>
      ) : (
        <>
          <ProductsGrid
            products={products}
            wishlistProductIds={wishlistProductIds}
            cartProductIds={cartProductIds}
          />
          <ProductsPagination
            currentPage={filter.page ?? 1}
            invalidPage={invalidPage}
            totalPages={totalPages}
          />
        </>
      )}
    </section>
  );
}

export default ProductsPage;
