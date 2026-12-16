import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";
import Image from "next/image";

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
