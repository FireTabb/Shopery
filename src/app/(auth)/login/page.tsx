import LoginPageContent from "@/src/features/auth/components/login-page-content";
import { getCurrentUser } from "@/src/features/auth/services/get-current-user";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function LoginPage() {
  return (
    <Suspense fallback={<p>Loading ...</p>}>
      <LoginPageContent />
    </Suspense>
  );
}

export default LoginPage;
