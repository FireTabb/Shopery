import CartPageSkeleton from "@/src/features/cart/components/card-skeleton";
import CartPageContent from "@/src/features/cart/components/cart-page-content";
import { Suspense } from "react";

function CartPage() {
  return (
    <Suspense fallback={<CartPageSkeleton />}>
      <CartPageContent />;
    </Suspense>
  );
}

export default CartPage;
