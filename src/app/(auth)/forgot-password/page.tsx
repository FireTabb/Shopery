import type { Metadata } from "next";
import ForgotPasswordPageContent from "@/src/features/auth/components/forgot-password-page-content";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Reset your Shopery account password — enter your email to receive a recovery link.",
};

function forgotPasswordPage() {
  return (
      <ForgotPasswordPageContent />
  );
}

export default forgotPasswordPage;