import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";
import Image from "next/image";
import ProfileNavigation from "@/src/features/profile/components/profile-navigation";
import { Suspense } from "react";
import { Spinner } from "@/src/components/ui/Spinner";

function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="flex gap-6 wrapper justify-center">
        <Suspense fallback={<Spinner />}>
          <ProfileNavigation />
        </Suspense>
        <div className="grow flex justify-center">{children}</div>
      </div>
      <Footer />
    </>
  );
}

export default ProfileLayout;
