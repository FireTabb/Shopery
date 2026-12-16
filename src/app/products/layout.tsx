import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";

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
