import CheckoutPageContent from "@/src/features/checkout/components/checkout-page-content";
import { Suspense } from "react";

function CheckoutPage() {
  return (
    <Suspense fallback={<p className="wrapper">Loading...</p>}>
      <CheckoutPageContent />;
    </Suspense>
  );
}

export default CheckoutPage;
