import ProductsPage from "@/src/features/products/components/product-list/products-page";
import { ProductSearchParams } from "@/src/features/products/types/product-filters";

type PageProps = {
  searchParams: Promise<ProductSearchParams>;
};
async function page({ searchParams }: PageProps) {
  return (
    <div>
      <ProductsPage searchParams={searchParams} />
    </div>
  );
}

export default page;
