"use client";

import { toast } from "@/components/ui/toast";
import { Spinner } from "@/src/components/ui/Spinner";
import { addToCartAction } from "@/src/features/cart/actions/add-to-cart-action";
import { removeFromCartAction } from "@/src/features/cart/actions/remove-from-cart-action";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import clsx from "clsx";
import { ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";

type AddToCartButtonProps = {
  productId: string;
  isInCart?: boolean;
};

function AddToCartButton({ productId, isInCart = false }: AddToCartButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [optimisticIsInCart, setOptimisticIsInCart] = useOptimistic(isInCart);
  const router = useRouter();

  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    startTransition(async () => {
      const nextIsInCart = !optimisticIsInCart;
      setOptimisticIsInCart(nextIsInCart);

      try {
        const result = nextIsInCart
          ? await addToCartAction({ productId })
          : await removeFromCartAction({ productId });

        if (!result.success) {
          toast.add({
            title: "failed",
            description: getErrorMessage(result.error.code),
          });
          return;
        }

        router.refresh();

        toast.add({
          title: "Success",
          description: nextIsInCart ? "Product added to cart" : "Product removed from cart",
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
    <button
      onClick={handleClick}
      disabled={isPending}
      className={clsx(
        "w-10 h-10 rounded-full flex items-center justify-center border shadow-sm transition-all duration-200 group",
        optimisticIsInCart
          ? "bg-primary text-white border-primary hover:bg-hard-primary hover:border-hard-primary"
          : "bg-white text-gray-8 border-gray-1 hover:bg-primary hover:text-white hover:border-primary",
      )}
      aria-label={optimisticIsInCart ? "Already in Cart" : "Add to Cart"}
    >
      {isPending ? (
        <Spinner color="white" />
      ) : (
        <ShoppingCart className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
      )}
    </button>
  );
}

export default AddToCartButton;
