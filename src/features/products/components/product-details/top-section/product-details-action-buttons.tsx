import WishlistButton from "@/src/features/wishlist/components/shared/wishlist-button";
import AddToCartButton from "../../../../cart/components/shared/add-to-cart-button";
import CartItemQuantityControl from "@/src/features/cart/components/shared/cart-item-quantity-control";
import { isProductInWishlist } from "@/src/features/wishlist/services/wishlist-service";
import { getCartItem } from "@/src/features/cart/services/cart-services";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

async function ProductDetailsActionButtons({ productId }: { productId: string }) {
  let isInWishlist;
  let cartItem;

  try {
    isInWishlist = await isProductInWishlist(productId);
    cartItem = await getCartItem(productId);
  } catch (error) {
    if (error instanceof AppError)
      return (
        <section className="wrapper mt-16 md:mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );

    throw error;
  }

  return (
    <div className="flex items-center gap-4 mb-8">
      {cartItem !== null ? (
        <CartItemQuantityControl productId={productId} quantity={cartItem?.quantity ?? 0} />
      ) : (
        <AddToCartButton productId={productId} />
      )}

      <WishlistButton productId={productId} size="lg" isInWishlist={isInWishlist} />
    </div>
  );
}

export default ProductDetailsActionButtons;
