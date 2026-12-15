import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";
import Image from "next/image";
import ProfileNavigation from "@/src/features/profile/components/profile-navigation";

function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <Image src={"/images/Breadcrumbs.png"} alt="" className="mb-10" width={1920} height={200} />
      <div className="flex gap-6 wrapper justify-center">
        <ProfileNavigation />
        <div className="grow flex justify-center">{children}</div>
      </div>
      <Footer />
    </>
  );
}

export default ProfileLayout;
