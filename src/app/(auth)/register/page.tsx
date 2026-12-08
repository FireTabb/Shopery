import RegisterPageContent from "@/src/features/auth/components/register-page-content";
import { Suspense } from "react";

async function RegisterPage() {
  return (
    <Suspense fallback={<p className="wrapper">Loading ...</p>}>
      <RegisterPageContent />;
    </Suspense>
  );
}

export default RegisterPage;
