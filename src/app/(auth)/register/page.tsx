import type { Metadata } from "next";
import RegisterPageContent from "@/src/features/auth/components/register-page-content";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a Shopery account to shop fresh groceries, save favorites, and track your orders.",
};

async function RegisterPage() {
  return (
    <Suspense fallback={<p className="wrapper">Loading ...</p>}>
      <RegisterPageContent />
    </Suspense>
  );
}

export default RegisterPage;