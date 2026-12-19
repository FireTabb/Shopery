import { mapCart } from "@/src/features/cart/mapper/cart-mapper";
import { calculateCartSummary } from "@/src/features/cart/services/calculate-cart-summary";
import { getCartItems } from "@/src/features/cart/services/cart-services";
import { getCartSummary } from "@/src/features/cart/services/get-cart-summary";
import Image from "next/image";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

async function CheckoutPageSummary() {
  let databaseCart;
  let cartItems;
  try {
    databaseCart = await getCartItems();
    cartItems = await getCartSummary();
  } catch (error) {
    if (error instanceof AppError)
      return (
        <section className="wrapper mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );

    throw error;
  }

  const cart = databaseCart.map((item) => mapCart(item));
  const summary = calculateCartSummary(cartItems);

  return (
    <>
      <div className="flex flex-col gap-4 mb-6 max-h-75 overflow-y-auto pr-2">
        {/* TODO: Map through your orderItems array here */}
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-50 rounded-lg overflow-hidden shrink-0 border border-gray-100 relative">
              <Image
                width={100}
                height={100}
                src={"/images/default.png"}
                alt={item.slug}
                className="w-full h-full object-contain mix-blend-multiply p-1.5"
              />
            </div>
            <div className="flex-1 flex flex-col">
              <span className="bmr text-gray-900 font-medium line-clamp-1">{item.name}</span>
              <span className="bsr text-gray-500">Qty: {item.quantity}</span>
            </div>
            <span className="bms text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <hr className="border-gray-100 mb-6" />
      {/* Price Breakdown */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="flex justify-between items-center">
          <span className="bmr text-gray-500">Subtotal:</span>
          <span className="bms text-gray-900">${summary.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="bmr text-gray-500">Shipping:</span>
          <span className="bms text-gray-900">
            {summary.shipping === 0 ? "Free" : `$${summary.shipping.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="bmr text-gray-500">Discount:</span>
          <span className="bms text-red-500">-${summary.discount.toFixed(2)}</span>
        </div>
      </div>

      <hr className="border-gray-100 mb-4" />

      {/* Final Total */}
      <div className="flex justify-between items-center mb-8">
        <span className="bms text-gray-900">Total:</span>
        <span className="bxm text-primary">${summary.finalTotal.toFixed(2)}</span>
      </div>
    </>
  );
}

export default CheckoutPageSummary;