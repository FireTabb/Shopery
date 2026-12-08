import { redirect } from "next/navigation";
import { getCurrentUser } from "../services/get-current-user";
import ForgotPasswordForm from "./forgot-password-form";

async function ForgotPasswordPageContent() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/");
  }

  return <ForgotPasswordForm />;
}

export default ForgotPasswordPageContent;
