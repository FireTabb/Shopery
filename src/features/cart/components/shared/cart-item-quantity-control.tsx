"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { useTransition } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  decreaseCartItemAction,
  increaseCartItemAction,
} from "@/src/features/cart/actions/update-cart-item-actions";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { toast } from "@/components/ui/toast";
import { Spinner } from "@/src/components/ui/Spinner";
import { removeFromCartAction } from "../../actions/remove-from-cart-action";
import { ActionResult } from "@/src/lib/errors/action-result";

type CartItemQuantityControlProps = {
  productId: string;
  quantity: number;
};

export default function CartItemQuantityControl({
  productId,
  quantity,
}: CartItemQuantityControlProps) {
  const [isPending, startTransition] = useTransition();
  const queryClient = useQueryClient();

  function invalidate() {
    return queryClient.invalidateQueries({
      queryKey: ["cart", productId],
    });
  }

  function handleAction(action: () => Promise<ActionResult>, successMessage?: string) {
    startTransition(async () => {
      try {
        const result = await action();

        if (!result.success) {
          toast.add({
            title: "failed",
            description: getErrorMessage(result.error.code),
          });
          return;
        }

        await invalidate();

        if (successMessage) {
          toast.add({
            title: "Removed",
            description: successMessage,
          });
        }
      } catch {
        toast.add({
          title: "failed",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  }

  function handleIncrease() {
    handleAction(() => increaseCartItemAction({ productId }));
  }

  function handleDecrease() {
    handleAction(() => decreaseCartItemAction({ productId }));
  }

  function handleRemove() {
    handleAction(() => removeFromCartAction({ productId }), "Product removed from cart");
  }

  if (isPending) {
    return (
      <div className="flex justify-center items-center border border-primary rounded-full h-12 w-full px-2">
        <Spinner className="w-full" />
      </div>
    );
  }

  return (
    <div className="flex justify-between text-center w-full! items-center border border-primary rounded-full h-12 px-2 gap-1">
      <div className="w-full flex justify-between px-5">
        <button
          onClick={handleDecrease}
          disabled={isPending}
          className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary transition-colors"
          aria-label="Decrease quantity"
        >
          <Minus className="w-4 h-4" />
        </button>

        <input
          type="text"
          value={quantity}
          readOnly
          className="w-10 text-center bmr text-gray-900 bg-transparent outline-none"
        />

        <button
          onClick={handleIncrease}
          disabled={isPending}
          className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary transition-colors"
          aria-label="Increase quantity"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="w-px h-6 bg-gray-200 mx-1" />

      <button
        onClick={handleRemove}
        disabled={isPending}
        className="w-8 h-8 mx-3 flex items-center justify-center text-gray-500 hover:text-red-500 transition-colors"
        aria-label="Remove from cart"
      >
        <Trash2 className="w-6 h-6" />
      </button>
    </div>
  );
}
