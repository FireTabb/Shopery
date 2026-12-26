import type { Metadata } from "next";
import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";

export const metadata: Metadata = {
  title: {
    default: "About Us",
    template: "%s | About | Shopery",
  },
  description:
    "Learn about Shopery — our story, mission, and commitment to delivering fresh vegetables and quality groceries to your door.",
  keywords: [
    "About Shopery",
    "Shopery story",
    "fresh groceries company",
    "our mission",
    "fresh vegetables delivery",
    "quality groceries",
  ],
  openGraph: {
    type: "website",
    siteName: "Shopery",
    title: "About Us | Shopery",
    description:
      "Learn about Shopery — our story, mission, and commitment to fresh groceries delivered to your door.",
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
      "Learn about Shopery — our story, mission, and commitment to fresh groceries.",
    images: ["/og/og-default.jpg"],
  },
};

function AboutLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

export default AboutLayout;