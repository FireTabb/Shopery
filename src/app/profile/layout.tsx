import type { Metadata } from "next";
import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";
import ProfileNavigation from "@/src/features/profile/components/profile-navigation";
import { Suspense } from "react";
import { Spinner } from "@/src/components/ui/Spinner";

export const metadata: Metadata = {
  title: {
    default: "My Account",
    template: "%s | My Account | Shopery",
  },
  description: "Manage your Shopery account, personal information, and orders.",
  robots: {
    index: false,
    follow: false,
  },
};

function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <section className="flex flex-col lg:flex-row gap-6 wrapper justify-center">
        <Suspense fallback={<Spinner />}>
          <ProfileNavigation />
        </Suspense>
        <div className="grow flex justify-center">{children}</div>
      </section>
      <Footer />
    </>
  );
}

export default ProfileLayout;
