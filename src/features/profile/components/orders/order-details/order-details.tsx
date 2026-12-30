import { notFound } from "next/navigation";
import { mapOrder } from "../../../mappers/orders.mapper";
import { getOrder } from "../../../services/orders-services";
import OrderDetailsAddressAndSummary from "./order-details-address-and-summary";
import OrderDetailsOrderProgress from "./order-details-order-progress";
import OrderDetailsProductsTable from "./order-details-products-table";
import { getOrderItems } from "../../../services/order-item-services";
import { mapOrderItem } from "../../../mappers/order-item.mapper";
import Link from "next/link";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

type OrderDetailProps = {
  params: Promise<{ orderNumber: string }>;
};

async function OrderDetail({ params }: OrderDetailProps) {
  const { orderNumber } = await params;

  let databaseOrder;
  try {
    databaseOrder = await getOrder(orderNumber);
  } catch (error) {
    if (error instanceof AppError)
      return (
        <section className="wrapper mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );

    throw error;
  }

  if (!databaseOrder) notFound();

  let databaseOrderItems;
  try {
    databaseOrderItems = await getOrderItems(databaseOrder.id);
  } catch (error) {
    if (error instanceof AppError)
      return (
        <section className="wrapper mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );

    throw error;
  }

  const order = mapOrder(databaseOrder);
  const orderItems = databaseOrderItems.map((orderItem) => mapOrderItem(orderItem));

  return (
    <div className="w-full max-w-246 mx-auto bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
      {/* =========================================
        Header: Order Title & Back Link
        ========================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <h2 className="bls text-gray-900">Order Details</h2>
          <span className="text-gray-300">•</span>
          <span className="bmr text-gray-500">{order.createdAt}</span>
          <span className="text-gray-300">•</span>
          <span className="bmr text-gray-500">{orderItems.length} Products</span>
        </div>

        {/* TODO: Connect to order history route or back handler */}
        <Link
          href="/profile/orders"
          className="bms text-primary hover:text-hard-primary transition-colors w-fit"
        >
          Back to List
        </Link>
      </div>

      {/* =========================================
        Top Section: Addresses & Order Summary
        ========================================= */}
      <OrderDetailsAddressAndSummary order={order} />

      {/* =========================================
        Middle Section: Order Progress Stepper
        ========================================= */}
      <OrderDetailsOrderProgress status={order.OrderStatus} />

      {/* =========================================
        Bottom Section: Ordered Products Table
        ========================================= */}
      <OrderDetailsProductsTable orderItems={orderItems} />
    </div>
  );
}

export default OrderDetail;