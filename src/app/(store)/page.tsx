import HomeHero from "@/src/features/home/components/home-hero/home-hero";
import FeaturedProducts from "@/src/features/home/components/featured-products/featured-products";
import { Suspense } from "react";
import TopCategories from "@/src/features/home/components/top-categories/top-categories";
import { ProductSkeleton } from "@/src/features/products/components/product-skeleton";
import { CategorySkeleton } from "@/src/features/categories/components/category-skeleton";
import TopSellingProducts from "@/src/features/home/components/top-sell-products/top-selling-products";

function StorePage() {
  return (
    <div>
      <HomeHero />
      <Suspense fallback={<ProductSkeleton productGridCols={4} productNumber={4} />}>
        <FeaturedProducts />
      </Suspense>

      <Suspense fallback={<CategorySkeleton categoryGridCols={6} categoryNumber={6} />}>
        <TopCategories />
      </Suspense>

      <Suspense fallback={<ProductSkeleton productGridCols={4} productNumber={4} />}>
        <TopSellingProducts />
      </Suspense>
    </div>
  );
}

export default StorePage;
