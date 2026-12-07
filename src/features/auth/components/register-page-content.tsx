import RegisterForm from "./register-form";
import { getCurrentUser } from "../services/get-current-user";
import { redirect } from "next/navigation";

export default async function RegisterPageContent() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/");
  }

  return <RegisterForm />;
}