import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";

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
