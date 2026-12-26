import type { Metadata } from "next";
import About from "@/src/app/about/components/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the Shopery story — who we are, what we stand for, and how we bring fresh vegetables and quality groceries from farm to your door.",
  keywords: [
    "About Shopery",
    "Shopery mission",
    "fresh produce company",
    "farm to door groceries",
    "our story",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    siteName: "Shopery",
    title: "About Us | Shopery",
    description:
      "Discover the Shopery story — fresh vegetables and quality groceries from farm to your door.",
    url: "/about",
    locale: "en_US",
    images: [
      {
        url: "/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "About Shopery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Shopery",
    description:
      "Discover the Shopery story — fresh vegetables and quality groceries from farm to your door.",
    images: ["/og/og-default.jpg"],
  },
};

function AboutPage() {
  return <About />;
}

export default AboutPage;