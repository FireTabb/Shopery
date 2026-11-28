import { mapProduct } from "../../mapper/product.mapper";
import { getProducts } from "../../services/product-service";
import type { Product } from "../../types/product";
import { ProductSearchParams } from "../../types/product-filters";
import ProductCard from "../product-card/product-card";

type ProductsGridProps = {
  searchParams: Promise<ProductSearchParams>;
};

async function ProductsGrid({ searchParams }: ProductsGridProps) {
  const params = await searchParams;

  const databaseProducts = await getProducts({
    category: params?.category,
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
    <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductsGrid;
