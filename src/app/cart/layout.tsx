import type { Metadata } from "next";
import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review the items in your Shopery shopping cart and proceed to checkout.",
  robots: {
    index: false,
    follow: true,
  },
};

function CartLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

export default CartLayout;