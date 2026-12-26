import type { Metadata } from "next";
import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Shopery order securely.",
  robots: {
    index: false,
    follow: false,
  },
};

function CheckoutLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

export default CheckoutLayout;