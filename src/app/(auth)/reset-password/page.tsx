import ResetPasswordPageContent from "@/src/features/auth/components/reset-password-page-content";
import { Suspense } from "react";

async function ResetPasswordPage() {
  return (
    <Suspense fallback={<p className="wrapper">Loading ...</p>}>
      <ResetPasswordPageContent />;
    </Suspense>
  );
}

export default ResetPasswordPage;
