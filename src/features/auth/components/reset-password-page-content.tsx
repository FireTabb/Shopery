import { redirect } from "next/navigation";
import { getCurrentUser } from "../services/get-current-user";
import { cookies } from "next/headers";
import ResetPasswordForm from "./reset-password-form";

async function ResetPasswordPageContent() {
  const cookieStore = await cookies();
  const isRecoveryFlow = cookieStore.get("password_recovery")?.value === "true";
  const user = await getCurrentUser();

  if (!user || !isRecoveryFlow) {
    redirect("/");
  }

  return <ResetPasswordForm />;
}

export default ResetPasswordPageContent;
