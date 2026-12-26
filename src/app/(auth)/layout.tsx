import type { Metadata } from "next";
import Header from "@/src/components/layout/header/header";
import Footer from "@/src/components/layout/footer";

export const metadata: Metadata = {
  title: {
    default: "Account",
    template: "%s | Shopery",
  },
  description: "Access your Shopery account — sign in, create an account, or recover your password.",
  robots: {
    index: false,
    follow: false,
  },
};

function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

export default AuthLayout;