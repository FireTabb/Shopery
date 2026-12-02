import FilterPanel from "./filter-panel/filter-panel";
import ProductsGrid from "./products-grid";
import { ProductSearchParams } from "../../types/product-filters";
import { getProducts, PAGE_SIZE } from "../../services/product-service";
import { Product } from "../../types/product";
import { mapProduct } from "../../mapper/product.mapper";
import ProductsPagination from "../products-pagination";

type ProductsPageProps = {
  searchParams: Promise<ProductSearchParams>;
};

async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;

  const selectedTags = Array.isArray(params.tags) ? params.tags : params.tags ? [params.tags] : [];

  const requestedPage = Number(params.page);
  const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const {
    products: databaseProducts,
    totalCount,
    invalidPage,
  } = await getProducts({
    search: params?.search,
    tags: selectedTags,
    category: params?.category,
    brand: params?.brand,
    minPrice: params?.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params?.maxPrice ? Number(params.maxPrice) : undefined,
    rate: params?.rate ? Number(params.rate) : undefined,
    sort: params?.sort,
    page: page,
  });

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const products: Product[] = databaseProducts.map((databaseProduct) =>
    mapProduct(databaseProduct),
  );

  return (
    <div className="wrapper">
      <FilterPanel foundProductsCount={totalCount} params={params} />
      <ProductsGrid products={products} />
      <ProductsPagination currentPage={page} invalidPage={invalidPage} totalPages={totalPages} />
    </div>
  );
}

export default ProductsPage;
