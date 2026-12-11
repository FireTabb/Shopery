"use client";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { Spinner } from "@/src/components/ui/Spinner";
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
      const result = await addToCartAction({ productId });
      if (!result.success) {
        toast.add({
          title: "failed",
          description: getErrorMessage(result.error.code),
        });
      }
      if (result.success) {
        toast.add({
          title: "Success",
          description: "Product added to the cart",
        });
      }

      await queryClient.invalidateQueries({
        queryKey: ["cart", productId],
      });
    });
  }

  return (
    <div className="h-full! flex justify-center w-full!">
      {isPending ? (
        <Spinner className="w-full!" />
      ) : (
        <Button
          disabled={isPending}
          onClick={handleAddToCart}
          className="h-full! w-full! rounded-full bms"
        >
          Add To Cart <ShoppingCart className="w-4! h-4!" />
        </Button>
      )}
    </div>
  );
}

export default AddToCardButton;
