import type { Metadata } from "next";
import { Spinner } from "@/src/components/ui/Spinner";
import Orders from "@/src/features/profile/components/orders/orders";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "My Orders",
  description: "View all your past orders on Shopery.",
};

function OrdersPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <Orders />
    </Suspense>
  );
}

export default OrdersPage;