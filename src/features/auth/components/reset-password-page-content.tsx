import { redirect } from "next/navigation";
import ResetPasswordForm from "./reset-password-form";
import { createClient } from "@/src/lib/supabase/server";

async function ResetPasswordPageContent() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  const isRecoveryFlow =
    !error &&
    Boolean(data?.claims.sub) &&
    data?.claims.amr?.some((method) => typeof method !== "string" && method.method === "recovery");

  if (!isRecoveryFlow) {
    redirect("/");
  }

  return <ResetPasswordForm />;
}

export default ResetPasswordPageContent;
