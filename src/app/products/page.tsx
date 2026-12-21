import ProductsPage from "@/src/features/products/components/product-list/products-page";
import { ProductSkeleton } from "@/src/features/products/components/product-skeleton";
import { ProductSearchParams } from "@/src/features/products/schemas/product-filters-schema";
import { Suspense } from "react";

type PageProps = {
  searchParams: Promise<ProductSearchParams>;
};
async function Page({ searchParams }: PageProps) {
  return (
    <div>
      <Suspense fallback={<ProductSkeleton productGridCols={4} productNumber={4} />}>
        <ProductsPage searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

export default Page;
