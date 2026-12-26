import type { Metadata } from "next";
import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";

export const metadata: Metadata = {
  title: {
    default: "Shopery — Fresh Vegetables & Groceries Online",
    template: "%s | Shopery",
  },
  description:
    "Shop fresh vegetables, fruits, and everyday groceries at Shopery. Explore our best sellers, featured products, and curated categories — delivered fast to your door.",
  keywords: [
    "Shopery",
    "fresh vegetables",
    "online grocery store",
    "best selling groceries",
    "featured products",
    "organic fruits and vegetables",
    "grocery delivery",
  ],
  openGraph: {
    type: "website",
    siteName: "Shopery",
    title: "Shopery — Fresh Vegetables & Groceries Online",
    description:
      "Shop fresh vegetables, fruits, and everyday groceries at Shopery. Best sellers, featured products, and categories — all in one place.",
    locale: "en_US",
    images: [
      {
        url: "/og/og-store.jpg",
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
      "Shop fresh vegetables, fruits, and everyday groceries — delivered fast to your door.",
    images: ["/og/og-store.jpg"],
  },
};

function StoreLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <div>{children}</div>
      <Footer />
    </>
  );
}

export default StoreLayout;
