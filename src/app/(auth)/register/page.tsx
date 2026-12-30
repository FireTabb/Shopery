import type { Metadata } from "next";
import RegisterPageContent from "@/src/features/auth/components/register-page-content";
import { Suspense } from "react";
import RegisterFormSkeleton from "@/src/features/auth/components/register-form-skeleton";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Create a Shopery account to shop fresh groceries, save favorites, and track your orders.",
};

async function RegisterPage() {
  return (
    <Suspense fallback={<RegisterFormSkeleton />}>
      <RegisterPageContent />
    </Suspense>
  );
}

export default RegisterPage;
