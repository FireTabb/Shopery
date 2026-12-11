"use client";

import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { X } from "lucide-react";
import { useTransition } from "react";
import { removeFromCartAction } from "../../actions/remove-from-cart-action";
import { Spinner } from "@/src/components/ui/Spinner";

type CartPageItemListRemoveButtonProps = {
  productId: string;
};

function CartPageItemListRemoveButton({ productId }: CartPageItemListRemoveButtonProps) {
  const [isPending, startTransition] = useTransition();

  async function handleRemove() {
    startTransition(async () => {
      const result = await removeFromCartAction({ productId });

      if (!result.success) {
        toast.add({
          title: "failed",
          description: getErrorMessage(result.error.code),
        });
      }

      if (result.success) {
        toast.add({
          title: "Removed",
          description: "Product removed from cart",
        });
      }
    });
  }
  return (
    <div className="flex justify-end md:justify-center">
      {isPending ? (
        <Spinner />
      ) : (
        <button
          type="button"
          disabled={isPending}
          onClick={handleRemove}
          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 hover:bg-red-50 transition-all"
          aria-label="Remove item"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default CartPageItemListRemoveButton;
