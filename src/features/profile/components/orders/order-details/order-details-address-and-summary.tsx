import { Order } from "../../../type/order";

type OrderDetailsAddressAndSummaryProps = {
  order: Order;
};

function OrderDetailsAddressAndSummary({ order }: OrderDetailsAddressAndSummaryProps) {
  return (
    <div className="flex flex-col 2xl:flex-row gap-6 py-6">
      {/* Left Card: Billing & Shipping Addresses */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 rounded-xl border border-gray-200 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
        {/* Billing Address */}
        <div className="p-4 sm:p-5 lg:p-6 flex flex-col">
          <span className="bts text-gray-400 uppercase tracking-wider mb-4">Billing Address</span>

          <h4 className="bms text-gray-900 mb-1">{`${order.customer.firstName} ${order.customer.lastName}`}</h4>
          <p className="bsr text-gray-500 leading-relaxed mb-5 wrap-break-word">
            {`${order.billingAddress.zipCode}, ${order.billingAddress.streetAddress} , ${order.billingAddress.countryRegion}, ${order.billingAddress.state}`}
          </p>

          <div className="flex flex-col gap-3 mt-auto">
            <div>
              <span className="btr text-gray-400 uppercase tracking-wider block mb-0.5">Email</span>
              <span className="bsr text-gray-900 break-all">{order.customer.email}</span>
            </div>
            <div>
              <span className="btr text-gray-400 uppercase tracking-wider block mb-0.5">Phone</span>
              <span className="bsr text-gray-900">{order.customer.phone}</span>
            </div>
          </div>
        </div>

        {/* Shipping Address */}
        <div className="p-4 sm:p-5 lg:p-6 flex flex-col">
          <span className="bts text-gray-400 uppercase tracking-wider mb-4">Shipping Address</span>

          <h4 className="bms text-gray-900 mb-1">{`${order.customer.firstName} ${order.customer.lastName}`}</h4>
          <p className="bsr text-gray-500 leading-relaxed mb-5 wrap-break-word">
            {`${order.billingAddress.zipCode}, ${order.billingAddress.streetAddress} , ${order.billingAddress.countryRegion}, ${order.billingAddress.state}`}
          </p>

          <div className="flex flex-col gap-3 mt-auto">
            <div>
              <span className="btr text-gray-400 uppercase tracking-wider block mb-0.5">Email</span>
              <span className="bsr text-gray-900 break-all">{order.customer.email}</span>
            </div>
            <div>
              <span className="btr text-gray-400 uppercase tracking-wider block mb-0.5">Phone</span>
              <span className="bsr text-gray-900">{order.customer.phone}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Card: Order Meta & Price Breakdown */}
      <div className="w-full 2xl:w-77.5 shrink-0 rounded-xl border border-gray-200 p-4 sm:p-5 lg:p-6 flex flex-col justify-between">
        {/* Order ID & Payment Method */}
        <div className="grid grid-cols-2 divide-x divide-gray-100 pb-4 border-b border-gray-100">
          <div className="pr-3">
            <span className="btr text-gray-400 uppercase tracking-wider block mb-1">Order ID:</span>
            <span className="bms text-gray-900 break-all">#{order.orderNumber}</span>
          </div>
          <div className="pl-3">
            <span className="btr text-gray-400 uppercase tracking-wider block mb-1">
              Payment Method:
            </span>
            <span className="bms text-gray-900 wrap-break-word">{order.paymentMethod}</span>
          </div>
        </div>

        {/* Price Rows */}
        <div className="flex flex-col gap-2.5 py-4">
          <div className="flex justify-between items-center">
            <span className="bsr text-gray-500">Subtotal:</span>
            <span className="bms text-gray-900">${order.pricing.subtotal}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="bsr text-gray-500">Discount</span>
            <span className="bms text-gray-900">${order.pricing.discountAmount}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="bsr text-gray-500">Shipping</span>
            <span className="bms text-gray-900">
              {order.pricing.shippingAmount === 0 ? "Free" : `$${order.pricing.shippingAmount}`}
            </span>
          </div>
        </div>

        {/* Final Total */}
        <div className="flex justify-between items-center pt-3 border-t border-gray-100">
          <span className="bms text-gray-900">Total</span>
          <span className="bls text-primary">${order.pricing.finalTotal}</span>
        </div>
      </div>
    </div>
  );
}

export default OrderDetailsAddressAndSummary;
