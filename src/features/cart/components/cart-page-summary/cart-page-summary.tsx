import { calculateCartSummary } from "../../services/calculate-cart-summary";
import { getCartSummary } from "../../services/get-cart-summary";

async function CartPageSummary() {
  const cartItems = await getCartSummary();

  const summary = calculateCartSummary(cartItems);

  return (
    <div className="w-full lg:w-95 shrink-0 bg-white rounded-2xl border border-gray-200 p-6 md:p-8 sticky top-24">
      <h3 className="bxm text-gray-900 mb-6">Cart Total</h3>

      {/* Price Breakdown */}
      <div className="flex flex-col gap-4 mb-6 border-b border-gray-100 pb-6">
        <div className="flex justify-between items-center">
          <span className="bmr text-gray-500">Subtotal:</span>
          {/* TODO: Replace with calculated subtotal */}
          <span className="bms text-gray-900">${summary.subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="bmr text-gray-500">Shipping:</span>
          {/* TODO: Replace with calculated shipping cost */}
          <span className="bms text-gray-900">
            {summary.shipping === 0 ? "Free" : `$${summary.shipping.toFixed(2)}`}
          </span>
        </div>

        {/* Added Discount Row */}
        <div className="flex justify-between items-center">
          <span className="bmr text-gray-500">Discount:</span>
          {/* TODO: Replace with calculated discount amount */}
          <span className="bms text-red-500">-${summary.discount.toFixed(2)}</span>
        </div>
      </div>

      {/* Final Totals */}
      <div className="flex flex-col gap-3 mb-8">
        {/* Added Original Total Row */}
        <div className="flex justify-between items-center">
          <span className="bmr text-gray-500">Original Price:</span>
          {/* TODO: Replace with original subtotal before discount */}
          <span className="bsr text-gray-400 line-through">
            ${summary.originalTotal.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="bms text-gray-900">Total:</span>
          {/* TODO: Replace with final calculated total */}
          <span className="bxm text-primary">${summary.finalTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Checkout Button */}
      <button
        type="button"
        // TODO: Add handler to proceed to checkout
        className="w-full h-14 bg-primary text-white rounded-full bms flex items-center justify-center hover:bg-hard-primary transition-all shadow-lg shadow-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        Proceed to checkout
      </button>
    </div>
  );
}

export default CartPageSummary;
