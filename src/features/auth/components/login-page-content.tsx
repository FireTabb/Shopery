import LoginForm from "./login-form";
import { getCurrentUser } from "../services/get-current-user";
import { redirect } from "next/navigation";

export default async function LoginPageContent() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/");
  }

  return <LoginForm />;
}
