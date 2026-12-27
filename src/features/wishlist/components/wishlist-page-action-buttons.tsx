"use client";

import { X } from "lucide-react";
import { useTransition } from "react";

import { removeFromWishlistAction } from "../actions/wishlist-actions";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { Spinner } from "@/src/components/ui/Spinner";
import AddToCardButton from "../../cart/components/shared/add-to-cart-button";

type WishlistPageActionButtonsProps = {
  productId: string;
  isInStock: boolean;
};

function WishlistPageActionButtons({ isInStock, productId }: WishlistPageActionButtonsProps) {
  const [isPending, startTransition] = useTransition();

  function handleRemoveFromWishlist() {
    startTransition(async () => {
      try {
        const result = await removeFromWishlistAction({ productId });

        if (!result.success) {
          toast.add({
            title: "Failed",
            description: getErrorMessage(result.error.code),
          });
          return;
        }

        toast.add({
          title: "Removed",
          description: "Product removed from wishlist.",
        });
      } catch {
        toast.add({
          title: "Failed",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  }

  return (
    <div className="flex h-10 px-6 items-center gap-4 justify-end">
      {/* Add to Cart Button */}
      {isInStock ? (
        <AddToCardButton productId={productId} />
      ) : (
        <button
          type="button"
          disabled
          className="h-full! w-full! rounded-full bms transition-all duration-200 bg-gray-100 text-gray-400 cursor-not-allowed"
        >
          Add to Cart
        </button>
      )}

      {/* Remove Button */}
      {isPending ? (
        <Spinner color="black" />
      ) : (
        <button
          type="button"
          className="w-8! h-8! aspect-square rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 hover:bg-red-50 transition-all"
          aria-label="Remove item"
          disabled={isPending}
          onClick={handleRemoveFromWishlist}
        >
          <X className="w-6! h-6!" />
        </button>
      )}
    </div>
  );
}

export default WishlistPageActionButtons;
