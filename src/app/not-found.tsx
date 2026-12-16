import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Header from "../components/layout/header/header";
import Footer from "../components/layout/footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="mx-auto my-20 flex flex-col items-center justify-center gap-7">
        <Image alt="not-found" width={600} height={350} src={"/images/not-found-page.png"} />
        <h2 className="h3s">Opps! page not found</h2>
        <p className="text-gray-5">Could not find requested resource</p>
        <Link href="/">
          <Button className="bss h-full! py-3">Back to Home</Button>
        </Link>
      </div>
      <Footer />
    </>
  );
}
