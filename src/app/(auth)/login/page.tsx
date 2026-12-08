import LoginPageContent from "@/src/features/auth/components/login-page-content";
import { Suspense } from "react";

async function LoginPage() {
  return (
    <Suspense fallback={<p className="wrapper">Loading ...</p>}>
      <LoginPageContent />
    </Suspense>
  );
}

export default LoginPage;
