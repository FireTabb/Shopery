import type { Metadata } from "next";
import ProductDetailsPage from "@/src/features/products/components/product-details/product-details-page";
import ProductDetailsPageSkeleton from "@/src/features/products/components/product-details/product-details-page-skeleton";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Product Details",
  description: "View product details on Shopery — fresh vegetables and groceries.",
};

type Props = {
  params: Promise<{ slug: string }>;
};

async function Page({ params }: Props) {
  return (
    <Suspense fallback={<ProductDetailsPageSkeleton />}>
      <ProductDetailsPage params={params} />
    </Suspense>
  );
}

export default Page;