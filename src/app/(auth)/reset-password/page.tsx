import type { Metadata } from "next";
import ResetPasswordPageContent from "@/src/features/auth/components/reset-password-page-content";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Set a new password for your Shopery account.",
};

async function ResetPasswordPage() {
  return (
    <Suspense fallback={<p className="wrapper">Loading ...</p>}>
      <ResetPasswordPageContent />
    </Suspense>
  );
}

export default ResetPasswordPage;