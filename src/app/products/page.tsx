import type { Metadata } from "next";
import ProductsPage from "@/src/features/products/components/product-list/products-page";
import { ProductSkeleton } from "@/src/features/products/components/product-skeleton";
import { ProductSearchParams } from "@/src/features/products/schemas/product-filters-schema";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Shop All Products",
  description:
    "Explore all products at Shopery — fresh vegetables, fruits, and everyday groceries. Filter by category, brand, tag, price, and rating, and sort by price or newest.",
  keywords: [
    "Shopery products",
    "all groceries",
    "fresh vegetables",
    "shop groceries online",
    "filter by price",
    "filter by rating",
    "sort groceries",
  ],
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    type: "website",
    siteName: "Shopery",
    title: "Shop All Products | Shopery",
    description:
      "Explore all Shopery products — filter by category, brand, tag, price, and rating.",
    url: "/products",
    locale: "en_US",
    images: [
      {
        url: "/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Shopery — Shop All Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shop All Products | Shopery",
    description:
      "Explore all Shopery products — fresh vegetables, fruits, and groceries.",
    images: ["/og/og-default.jpg"],
  },
};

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