import HomeHero from "@/src/features/home/components/home-hero/home-hero";
import FeaturedProducts from "@/src/features/home/components/featured-products";
import { Suspense } from "react";

async function page() {
  return (
    <div>
      <HomeHero />
      <Suspense fallback={<p>Loading...</p>}>
        <FeaturedProducts />
      </Suspense>
    </div>
  );
}

export default page;
