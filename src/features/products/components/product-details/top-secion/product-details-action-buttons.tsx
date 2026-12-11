"use client";

import WishlistButton from "@/src/features/wishlist/components/shared/wishlist-button";
import AddToCartButton from "../../../../cart/components/shared/add-to-cart-button";
import { useQuery } from "@tanstack/react-query";
import { getCartItem } from "@/src/features/cart/api/cart-api";
import CartItemQuantityControl from "@/src/features/cart/components/shared/cart-item-quantity-control";

function ProductDetailsActionButtons({ productId }: { productId: string }) {
  const {
    data: cartItem,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["cart", productId],
    queryFn: () => getCartItem(productId),
  });

  return (
    <div className="flex items-center gap-4 mb-8">
      {isLoading ? (
        <div className="h-12 w-full rounded-full bg-gray-100 animate-pulse" />
      ) : isError ? (
        <div className="flex items-center justify-center h-12 w-full px-4 text-sm text-red-500 border border-red-200 rounded-full">
          Failed to get Product status in Cart
        </div>
      ) : cartItem !== null ? (
        <CartItemQuantityControl productId={productId} quantity={cartItem?.quantity ?? 0} />
      ) : (
        <AddToCartButton productId={productId} />
      )}

      <WishlistButton productId={productId} size="lg" />
    </div>
  );
}

export default ProductDetailsActionButtons;
