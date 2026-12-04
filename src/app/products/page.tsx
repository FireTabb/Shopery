import ProductsPage from "@/src/features/products/components/product-list/products-page";
import { ProductSearchParams } from "@/src/features/products/schemas/product-filters-schema";
import { Suspense } from "react";

type PageProps = {
  searchParams: Promise<ProductSearchParams>;
};
async function page({ searchParams }: PageProps) {
  return (
    <div>
      <Suspense fallback={<p className="wrapper">Loading...</p>}>
        <ProductsPage searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

export default page;
