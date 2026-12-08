"use client";

import { X } from "lucide-react";
import { removeFromWishlistAction } from "../actions/wishlist-actions";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { useState } from "react";
import { useRouter } from "next/navigation";

type WishlistPageActionButtonsProps = {
  productId: string;
  isInStock: boolean;
};

function WishlistPageActionButtons({ isInStock, productId }: WishlistPageActionButtonsProps) {
  const [isPending, setIsPending] = useState(false);

  const { refresh } = useRouter();

  async function handleRemoveFromWishlist() {
    setIsPending(true);

    try {
      const result = await removeFromWishlistAction({ productId });

      if (!result.success) {
        toast.add({
          title: "failed",
          description: getErrorMessage(result.error.code),
        });
      }
    } finally {
      setIsPending(false);
      refresh();
    }
  }

  return (
    <div className="flex items-center gap-4 justify-end">
      {/* Add to Cart Button */}
      <button
        type="button"
        disabled={!isInStock}
        // TODO: Add onClick handler for adding to cart
        className={`h-10 px-6 rounded-full bss transition-all duration-200 ${
          isInStock
            ? "bg-primary text-white hover:bg-hard-primary shadow-sm shadow-primary/20"
            : "bg-gray-100 text-gray-400 cursor-not-allowed"
        }`}
      >
        Add to Cart
      </button>

      {/* Remove Button */}
      <button
        type="button"
        // TODO: Add onClick handler for removing item from wishlist
        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 hover:bg-red-50 transition-all"
        aria-label="Remove item"
        disabled={isPending}
        onClick={handleRemoveFromWishlist}
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export default WishlistPageActionButtons;
