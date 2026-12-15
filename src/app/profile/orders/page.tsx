import { Spinner } from "@/src/components/ui/Spinner";
import Orders from "@/src/features/profile/components/orders/orders";
import { Suspense } from "react";

function OrdersPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <Orders />;
    </Suspense>
  );
}

export default OrdersPage;
