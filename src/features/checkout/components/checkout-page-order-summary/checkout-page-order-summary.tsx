import { ShieldCheck, Lock } from "lucide-react";
import CheckoutPageSummary from "./checkout-page-summary";
import CheckoutPagePaymentMethod from "./checkout-page-payment-method";

function CheckoutPageOrderSummary() {
  return (
    <div className="w-full lg:w-[40%] shrink-0 sticky top-24">
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h3 className="bxm text-gray-900 mb-6">Order Summary</h3>

        {/* Ordered Products List */}
        <CheckoutPageSummary />

        {/* Payment Method */}
        <h3 className="h4s text-gray-900 mb-6">Payment Method</h3>
        <CheckoutPagePaymentMethod />

        {/* Place Order Button (Submit) */}
        <button
          type="submit"
          className="w-full h-14 bg-primary text-white rounded-full bms flex items-center justify-center gap-2 hover:bg-hard-primary transition-all shadow-lg shadow-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Place Order
          <Lock className="w-4 h-4" />
        </button>

        <p className="btr text-center text-gray-400 mt-4 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          Secure Checkout
        </p>
      </div>
    </div>
  );
}

export default CheckoutPageOrderSummary;
