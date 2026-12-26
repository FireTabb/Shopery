import type { Metadata } from "next";
import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";

export const metadata: Metadata = {
  title: {
    default: "Shop — Fresh Vegetables & Groceries",
    template: "%s | Shopery",
  },
  description:
    "Browse Shopery's full catalog of fresh vegetables, fruits, and everyday groceries. Filter by category, brand, tag, price, and rating to find exactly what you need.",
  keywords: [
    "Shopery shop",
    "buy groceries online",
    "fresh vegetables online",
    "online grocery catalog",
    "filter groceries by brand",
    "organic produce",
    "fresh fruits and vegetables",
  ],
  openGraph: {
    type: "website",
    siteName: "Shopery",
    title: "Shop — Fresh Vegetables & Groceries",
    description:
      "Browse the full Shopery catalog. Filter by category, brand, tag, price, and rating to find the freshest groceries.",
    locale: "en_US",
    images: [
      {
        url: "/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Shopery — Shop Fresh Vegetables & Groceries",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shop — Fresh Vegetables & Groceries",
    description:
      "Browse the full Shopery catalog — filter by category, brand, price, and rating.",
    images: ["/og/og-default.jpg"],
  },
};

function StoreLayout({ children }: LayoutProps<"/products">) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

export default StoreLayout;