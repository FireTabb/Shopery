import { Spinner } from "@/src/components/ui/Spinner";
import EditAccount from "@/src/features/profile/components/edit-account/edit-account";
import { Suspense } from "react";

function SettingPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <EditAccount />
    </Suspense>
  );
}

export default SettingPage;
