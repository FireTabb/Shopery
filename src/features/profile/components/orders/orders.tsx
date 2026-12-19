import Link from "next/link";
import { getOrdersBaseInfo } from "../../services/orders-services";
import { mapOrderBaseInfo } from "../../mappers/orders-base-info.mapper";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

async function Orders() {
  let databaseOrders;
  try {
    databaseOrders = await getOrdersBaseInfo();
  } catch (error) {
    if (error instanceof AppError)
      return (
        <section className="wrapper mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );

    throw error;
  }

  const orders = databaseOrders.map((order) => mapOrderBaseInfo(order));
  return (
    <div className="w-full max-w-246 mx-auto bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
      {/* =========================================
        Header
        ========================================= */}
      <h3 className="bxm text-gray-900 mb-6">Order History</h3>

      {/* =========================================
        Table Header (Hidden on mobile)
        ========================================= */}
      <div className="hidden md:grid md:grid-cols-[1fr_1.2fr_1.5fr_1fr_auto] gap-4 items-center bg-gray-50 px-4 py-3 rounded-lg mb-2">
        <span className="bts text-gray-500 uppercase tracking-wider">Order ID</span>
        <span className="bts text-gray-500 uppercase tracking-wider">Date</span>
        <span className="bts text-gray-500 uppercase tracking-wider">Total</span>
        <span className="bts text-gray-500 uppercase tracking-wider">Status</span>
        <span className="w-24"></span> {/* Empty column for View Details link */}
      </div>

      {/* =========================================
        Orders List
        ========================================= */}
      <div className="flex flex-col">
        {/* TODO: Map through your orders data here */}
        {orders.map((order) => (
          <div
            key={order.orderNumber}
            className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr_1.5fr_1fr_auto] gap-2 md:gap-4 items-start md:items-center px-4 py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors"
          >
            {/* Order ID */}
            <div className="flex items-center justify-between md:block">
              <span className="bts text-gray-400 md:hidden">Order ID:</span>
              <span className="bmr text-gray-900 font-medium">#{order.orderNumber}</span>
            </div>

            {/* Date */}
            <div className="flex items-center justify-between md:block">
              <span className="bts text-gray-400 md:hidden">Date:</span>
              <span className="bmr text-gray-600">{order.createdAt}</span>
            </div>

            {/* Total & Product Count */}
            <div className="flex items-center justify-between md:block">
              <span className="bts text-gray-400 md:hidden">Total:</span>
              <div className="flex items-center gap-1.5">
                <span className="bms text-gray-900">${order.finalTotal}</span>
                <span className="bsr text-gray-500">
                  ({order.orderItemCount} {order.orderItemCount === 1 ? "Product" : "Products"})
                </span>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center justify-between md:block">
              <span className="bts text-gray-400 md:hidden">Status:</span>
              <span className="bmr text-gray-600">{order.OrderStatus}</span>
            </div>

            {/* Action Link */}
            <div className="mt-2 md:mt-0 flex justify-end">
              {/* TODO: Replace with Next.js <Link href={`/profile/orders/${order.id}`}> */}
              <Link
                href={`/profile/orders/${order.orderNumber}`}
                className="bms text-primary hover:text-hard-primary transition-colors whitespace-nowrap"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;
