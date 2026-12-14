"use client";
import WishlistButton from "../../../../wishlist/components/shared/wishlist-button";
import { useQuery } from "@tanstack/react-query";
import { getCartItem } from "@/src/features/cart/api/cart-api";
import CartItemQuantityControl from "@/src/features/cart/components/shared/cart-item-quantity-control";
import AddToCartButton from "../../../../cart/components/shared/add-to-cart-button";
import { getProductWishlistStatus } from "@/src/features/wishlist/api/wishlist-api";
import { Spinner } from "@/src/components/ui/Spinner";

function QuickViewPanelActionButtons({ productId }: { productId: string }) {
  const {
    data: cartItem,
    isLoading: isLoadingCart,
    isError: isCartError,
  } = useQuery({
    queryKey: ["cart", productId],
    queryFn: () => getCartItem(productId),
  });

  const {
    data: isInWishlist,
    isLoading: isLoadingWishlist,
    isError: isWishlistError,
  } = useQuery({
    queryKey: ["wishlist", productId],
    queryFn: () => getProductWishlistStatus(productId),
  });

  return (
    <div className="flex items-center gap-4 mb-8">
      {isLoadingCart ? (
        <div className="h-12 w-full rounded-full bg-gray-100 animate-pulse" />
      ) : isCartError ? (
        <div className="flex items-center justify-center h-12 w-full px-4 text-sm text-red-500 border border-red-200 rounded-full">
          Failed to get Product status in Cart
        </div>
      ) : cartItem !== null ? (
        <CartItemQuantityControl productId={productId} quantity={cartItem?.quantity ?? 0} />
      ) : (
        <AddToCartButton productId={productId} />
      )}
      {isLoadingWishlist ? (
        <Spinner />
      ) : isWishlistError ? (
        <p className="flex items-center justify-center h-12 w-full px-4 text-sm text-red-500 border border-red-200 rounded-full">
          Error
        </p>
      ) : (
        <WishlistButton productId={productId} size="lg" isInWishlist={isInWishlist || false} />
      )}
    </div>
  );
}

export default QuickViewPanelActionButtons;
