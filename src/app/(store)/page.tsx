import type { Metadata } from "next";
import HomeHero from "@/src/features/home/components/home-hero/home-hero";
import FeaturedProducts from "@/src/features/home/components/featured-products/featured-products";
import { Suspense } from "react";
import TopCategories from "@/src/features/home/components/top-categories/top-categories";
import { ProductSkeleton } from "@/src/features/products/components/product-skeleton";
import { CategorySkeleton } from "@/src/features/categories/components/category-skeleton";
import TopSellingProducts from "@/src/features/home/components/top-sell-products/top-selling-products";

export const metadata: Metadata = {
  title: {
    absolute: "Shopery — Fresh Vegetables & Groceries Online",
  },
  description:
    "Discover farm-fresh vegetables, fruits, and everyday groceries at Shopery. Shop our best sellers, browse curated categories, and explore featured products — delivered fresh to your door.",
  keywords: [
    "Shopery",
    "fresh vegetables online",
    "buy vegetables online",
    "organic produce delivery",
    "best selling groceries",
    "featured products",
    "fresh fruits and vegetables",
    "online grocery store",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Shopery",
    title: "Shopery — Fresh Vegetables & Groceries Online",
    description:
      "Farm-fresh vegetables, fruits, and everyday groceries — best sellers, featured products, and curated categories, delivered fast.",
    url: "/",
    locale: "en_US",
    images: [
      {
        url: "/og/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Shopery — Fresh Vegetables & Groceries Online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopery — Fresh Vegetables & Groceries Online",
    description:
      "Farm-fresh vegetables, fruits, and everyday groceries — delivered fast to your door.",
    images: ["/og/og-home.jpg"],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Shopery",
  url: "https://shopery.example.com", // TODO: replace with the real domain
  description:
    "Shopery — Fresh vegetables, fruits, and everyday groceries delivered to your door.",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://shopery.example.com/search?q={search_term_string}", // TODO: adjust to your real search route
    "query-input": "required name=search_term_string",
  },
};

function StorePage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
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