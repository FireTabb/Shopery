import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";
import Image from "next/image";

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
