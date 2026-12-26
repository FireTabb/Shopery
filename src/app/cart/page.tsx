import type { Metadata } from "next";
import CartPageSkeleton from "@/src/features/cart/components/card-skeleton";
import CartPageContent from "@/src/features/cart/components/cart-page-content";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review the items in your Shopery shopping cart and proceed to checkout.",
  robots: {
    index: false,
    follow: true,
  },
};

function CartPage() {
  return (
    <Suspense fallback={<CartPageSkeleton />}>
      <CartPageContent />
    </Suspense>
  );
}

export default CartPage;