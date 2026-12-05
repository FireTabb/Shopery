import ProductDetailsPage from "@/src/features/products/components/product-details/product-details-page";
import { Suspense } from "react";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

async function Page({ params }: Props) {
  return (
    <Suspense fallback={<p className="wrapper">Loading...</p>}>
      <ProductDetailsPage params={params} />
    </Suspense>
  );
}

export default Page;
