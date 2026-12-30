import type { Metadata } from "next";
import LoginPageContent from "@/src/features/auth/components/login-page-content";
import { Suspense } from "react";
import LoginFormSkeleton from "@/src/features/auth/components/login-form-skeleton";

export const metadata: Metadata = {
  title: "Login",
  description:
    "Sign in to your Shopery account to track orders, manage your wishlist, and check out faster.",
};

async function LoginPage() {
  return (
    <Suspense fallback={<LoginFormSkeleton />}>
      <LoginPageContent />
    </Suspense>
  );
}

export default LoginPage;
