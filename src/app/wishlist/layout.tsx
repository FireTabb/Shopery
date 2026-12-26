import type { Metadata } from "next";
import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved favorite products on Shopery.",
  robots: {
    index: false,
    follow: true,
  },
};

function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

export default AuthLayout;