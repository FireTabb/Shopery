import type { Metadata } from "next";
import CheckoutPageContent from "@/src/features/checkout/components/checkout-page-content";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Shopery order securely.",
  robots: {
    index: false,
    follow: false,
  },
};

function CheckoutPage() {
  return (
    <Suspense fallback={<p className="wrapper">Loading...</p>}>
      <CheckoutPageContent />
    </Suspense>
  );
}

export default CheckoutPage;