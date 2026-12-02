import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";

function StoreLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <div>
      {children}
      </div>
      <Footer />
    </>
  );
}

export default StoreLayout;
