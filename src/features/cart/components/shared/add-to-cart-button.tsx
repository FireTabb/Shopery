"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { addToCartAction } from "@/src/features/cart/actions/add-to-cart-action";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { useQueryClient } from "@tanstack/react-query";
import { ShoppingCart } from "lucide-react";
import { useTransition } from "react";

type AddToCardButtonProps = {
  productId: string;
};

function AddToCardButton({ productId }: AddToCardButtonProps) {
  const [isPending, startTransition] = useTransition();
  const queryClient = useQueryClient();

  function handleAddToCart() {
    startTransition(async () => {
      try {
        const result = await addToCartAction({ productId });

        if (!result.success) {
          toast.add({
            title: "failed",
            description: getErrorMessage(result.error.code),
          });
          return;
        }

        toast.add({
          title: "Success",
          description: "Product added to the cart",
        });

        await queryClient.invalidateQueries({
          queryKey: ["cart", productId],
        });
      } catch {
        toast.add({
          title: "failed",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  }

  return (
    <div className="h-full! flex justify-center w-full!">
      <Button
        disabled={isPending}
        onClick={handleAddToCart}
        className="h-full! w-full! rounded-full bms"
      >
        {isPending ? (
          <>Adding to cart...</>
        ) : (
          <>
            Add To Cart <ShoppingCart className="w-4! h-4!" />
          </>
        )}
      </Button>
    </div>
  );
}

export default AddToCardButton;
