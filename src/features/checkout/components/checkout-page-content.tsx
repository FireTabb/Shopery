import CheckoutPage from "./checkout-page";
import CheckoutPageOrderSummary from "./checkout-page-order-summary/checkout-page-order-summary";

function CheckoutPageContent() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      <CheckoutPage orderSummary={<CheckoutPageOrderSummary />} />
    </div>
  );
}

export default CheckoutPageContent;
