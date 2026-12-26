import type { Metadata } from "next";
import { Spinner } from "@/src/components/ui/Spinner";
import OrderDetail from "@/src/features/profile/components/orders/order-details.ts/order-details";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Order Details",
  description: "View the details of your Shopery order.",
};

type Props = {
  params: Promise<{
    orderNumber: string;
  }>;
};

async function OrderDetailsPage({ params }: Props) {
  return (
    <Suspense fallback={<Spinner />}>
      <OrderDetail params={params} />
    </Suspense>
  );
}

export default OrderDetailsPage;