
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import ProductDetailsPage from "@/src/features/products/components/product-details/product-details-page";
import ProductDetailsPageSkeleton from "@/src/features/products/components/product-details/product-details-page-skeleton";
import { getProductBySlug } from "@/src/features/products/services/product-service";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const primaryImage =
    product.images?.find((image) => image.is_primary) ??
    product.images?.[0];

  const description =
    product.description?.trim() ||
    `Discover ${product.name} at Shopery. Explore product details and shop online.`;

  const imageUrl = primaryImage?.image_url ?? "/og/og-default.jpg";

  return {
    title: product.name,
    description,

    alternates: {
      canonical: `/products/${product.slug}`,
    },

    openGraph: {
      type: "website",
      siteName: "Shopery",
      title: product.name,
      description,
      url: `/products/${product.slug}`,
      locale: "en_US",
      images: [
        {
          url: imageUrl,
          alt: primaryImage?.alt_text || product.name,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: [imageUrl],
    },
  };
}

async function Page({ params }: Props) {
  return (
    <Suspense fallback={<ProductDetailsPageSkeleton />}>
      <ProductDetailsPage params={params} />
    </Suspense>
  );
}

export default Page;
