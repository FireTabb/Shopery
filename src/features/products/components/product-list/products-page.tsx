import { Suspense } from "react";
import FilterPanel from "./filter-panel/filter-panel";
import ProductsGrid from "./products-grid";
import { ProductSearchParams } from "../../types/product-filters";
import { Spinner } from "@/src/components/ui/Spinner";

type ProductsPageProps = {
  searchParams: Promise<ProductSearchParams>;
};

function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <div className="wrapper">
      <Suspense fallback={<p>loading...</p>}>
        <FilterPanel searchParams={searchParams} />
      </Suspense>
      <Suspense key={"all"} fallback={<Spinner color="black" />}>
        <ProductsGrid searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

export default ProductsPage;
