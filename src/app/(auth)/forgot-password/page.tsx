import ForgotPasswordPageContent from "@/src/features/auth/components/forgot-password-page-content";
import { Suspense } from "react";

function forgotPasswordPage() {
  return (
    <Suspense fallback={<p className="wrapper">Loading ...</p>}>
      <ForgotPasswordPageContent />
    </Suspense>
  );
}

export default forgotPasswordPage;
