import { Spinner } from "@/src/components/ui/Spinner";
import Dashboard from "@/src/features/profile/components/dashboard";
import { Suspense } from "react";

async function Page() {
  return (
    <Suspense fallback={<Spinner />}>
      <Dashboard />;
    </Suspense>
  );
}

export default Page;
