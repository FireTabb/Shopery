import FilterPanel from "./filter-panel/filter-panel";
import ProductsGrid from "./products-grid";
import { ProductSearchParams } from "../../types/product-filters";
import { getProducts } from "../../services/product-service";
import { Product } from "../../types/product";
import { mapProduct } from "../../mapper/product.mapper";

type ProductsPageProps = {
  searchParams: Promise<ProductSearchParams>;
};

async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;

  const selectedTags = Array.isArray(params.tags) ? params.tags : params.tags ? [params.tags] : [];

  const databaseProducts = await getProducts({
    tags: selectedTags,
    category: params?.category,
    brand: params?.brand,
    minPrice: params?.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params?.maxPrice ? Number(params.maxPrice) : undefined,
    rate: params?.rate ? Number(params.rate) : undefined,
    sort: params?.sort,
    page: params?.page ? Number(params.page) : undefined,
  });

  const products: Product[] = databaseProducts.map((databaseProduct) =>
    mapProduct(databaseProduct),
  );

  return (
    <div className="wrapper">
      <FilterPanel foundProductsCount={products.length} params={params} />
      <ProductsGrid products={products} />
    </div>
  );
}

export default ProductsPage;
