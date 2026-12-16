import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";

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
