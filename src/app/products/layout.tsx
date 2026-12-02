import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";
import Image from "next/image";

function StoreLayout({ children }: LayoutProps<"/products">) {
  return (
    <>
      <Header />
      <Image src={"/images/Breadcrumbs.png"} alt="" className="mb-10" width={1920} height={200} />
      <div>{children}</div>
      <Footer />
    </>
  );
}

export default StoreLayout;
