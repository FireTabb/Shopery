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

  const {
    products: databaseProducts,
    totalCount,
    invalidPage,
  } = await getProducts({
    search: filter.search,
    tags: selectedTags,
    category: filter.category,
    brand: filter.brand,
    minPrice: filter.minPrice,
    maxPrice: filter.maxPrice,
    rate: filter.rate,
    sort: filter.sort,
    page: filter.page ?? 1,
    featured: filter.featured,
  });

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const products: Product[] = databaseProducts.map((databaseProduct) =>
    mapProduct(databaseProduct),
  );

  return (
    <section className="wrapper">
      <FilterPanel foundProductsCount={totalCount} params={params} />
      <ProductsGrid products={products} />
      <ProductsPagination
        currentPage={filter.page ?? 1}
        invalidPage={invalidPage}
        totalPages={totalPages}
      />
    </section>
  );
}

export default ProductsPage;
