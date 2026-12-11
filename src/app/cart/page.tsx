import CartPageContent from "@/src/features/cart/components/cart-page-content";
import { Suspense } from "react";

function CartPage() {
  return (
    <Suspense fallback={<p className="wrapper">Loading...</p>}>
      <CartPageContent />;
    </Suspense>
  );
}

export default CartPage;
