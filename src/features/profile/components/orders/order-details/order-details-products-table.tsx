import Image from "next/image";
import { OrderItem } from "../../../type/order-item";

type OrderDetailsProductsTableProps = {
  orderItems: OrderItem[];
};

function OrderDetailsProductsTable({ orderItems }: OrderDetailsProductsTableProps) {
  return (
    <div className="mt-4">
      {/* Table Header */}
      <div className="hidden sm:grid sm:grid-cols-[2fr_1fr_1fr_1fr] lg:hidden xl:grid gap-4 items-center bg-gray-50 px-4 py-3 rounded-lg mb-2">
        <span className="bts text-gray-500 uppercase tracking-wider">Product</span>
        <span className="bts text-gray-500 uppercase tracking-wider">Price</span>
        <span className="bts text-gray-500 uppercase tracking-wider text-center">Quantity</span>
        <span className="bts text-gray-500 uppercase tracking-wider text-right">Subtotal</span>
      </div>

      {/* Product Rows */}
      <div className="flex flex-col">
        {orderItems.map((orderItem) => (
          <div
            key={orderItem.id}
            className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr_1fr] lg:grid-cols-1 xl:grid-cols-[2fr_1fr_1fr_1fr] gap-2 sm:gap-4 items-center px-4 py-4 border-b border-gray-100 last:border-0"
          >
            {/* Product Info */}
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 bg-gray-50 rounded-lg overflow-hidden shrink-0 relative flex items-center justify-center">
                <Image
                  width={100}
                  height={100}
                  src={orderItem.productImageUrl || "/images/default.png"}
                  alt={orderItem.productImageAlt || "product-image"}
                  className="w-full h-full object-contain mix-blend-multiply p-1"
                />
              </div>
              <span className="bmr text-gray-900 font-medium flex-1 min-w-0 line-clamp-2">
                {orderItem.productName}
              </span>
            </div>

            {/* Unit Price */}
            <div className="flex items-center justify-between sm:block lg:flex xl:block">
              <span className="bts text-gray-400 sm:hidden lg:inline xl:hidden">Price:</span>
              <span className="bmr text-gray-900">${orderItem.unitPrice}</span>
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-between sm:justify-center lg:justify-between xl:justify-center">
              <span className="bts text-gray-400 sm:hidden lg:inline xl:hidden">Quantity:</span>
              <span className="bmr text-gray-900">x{orderItem.quantity}</span>
            </div>

            {/* Subtotal */}
            <div className="flex items-center justify-between sm:justify-end lg:justify-between xl:justify-end">
              <span className="bts text-gray-400 sm:hidden lg:inline xl:hidden">Subtotal:</span>
              <span className="bms text-gray-900">
                ${(orderItem.unitPrice * orderItem.quantity).toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderDetailsProductsTable;
