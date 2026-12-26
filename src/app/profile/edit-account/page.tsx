import type { Metadata } from "next";
import { Spinner } from "@/src/components/ui/Spinner";
import EditAccount from "@/src/features/profile/components/edit-account/edit-account";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your account settings — update your name, surname, and phone number on Shopery.",
};

function SettingPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <EditAccount />
    </Suspense>
  );
}

export default SettingPage;