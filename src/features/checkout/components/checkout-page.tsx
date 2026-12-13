import CheckoutPageBillingInfoForm from "./checkout-page-billing-info/checkout-page-billing-info-form";
// import CheckoutPageOrderSummary from "./checkout-page-order-summary/checkout-page-order-summary";

function CheckoutPage() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      {/* Page Title */}

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* =========================================
          Left Section: Billing Information Form
          ========================================= */}
        <CheckoutPageBillingInfoForm />

        {/* =========================================
          Right Section: Order Summary & Payment
          ========================================= */}
        {/* <CheckoutPageOrderSummary /> */}
      </div>
    </div>
  );
}

export default CheckoutPage;
