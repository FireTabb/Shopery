import type { Metadata } from "next";
import { Spinner } from "@/src/components/ui/Spinner";
import Dashboard from "@/src/features/profile/components/dashboard";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview of your Shopery account.",
};

async function Page() {
  return (
    <Suspense fallback={<Spinner />}>
      <Dashboard />
    </Suspense>
  );
}

export default Page;
