"use client";

import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { Minus, Plus } from "lucide-react";
import { useTransition } from "react";
import {
  decreaseCartItemAction,
  increaseCartItemAction,
} from "../../actions/update-cart-item-actions";
import { Spinner } from "@/src/components/ui/Spinner";

type CartPageItemListQuantityButtonsProps = {
  currentQuantity: number;
  productId: string;
};

function CartPageItemListQuantityButtons({
  currentQuantity,
  productId,
}: CartPageItemListQuantityButtonsProps) {
  const [isPending, startTransition] = useTransition();

  async function handleIncrease() {
    startTransition(async () => {
      const result = await increaseCartItemAction({ productId });

      if (!result.success) {
        toast.add({
          title: "failed",
          description: getErrorMessage(result.error.code),
        });
      }
    });
  }

  async function handleDecrease() {
    startTransition(async () => {
      const result = await decreaseCartItemAction({ productId });

      if (!result.success) {
        toast.add({
          title: "failed",
          description: getErrorMessage(result.error.code),
        });
      }
    });
  }

  return (
    <div>
      <div className="inline-flex justify-center items-center border border-gray-200 rounded-full h-10 px-1">
        {isPending ? (
          <Spinner />
        ) : (
          <>
            <button
              type="button"
              disabled={isPending}
              onClick={handleDecrease}
              className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary disabled:hover:text-gray-500 transition-colors rounded-full hover:bg-gray-50"
            >
              <Minus className="w-4 h-4" />
            </button>

            <span className="w-8 text-center bmr text-gray-900">{currentQuantity}</span>

            <button
              type="button"
              disabled={isPending}
              onClick={handleIncrease}
              className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary disabled:hover:text-gray-500 transition-colors rounded-full hover:bg-gray-50"
            >
              <Plus className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default CartPageItemListQuantityButtons;
