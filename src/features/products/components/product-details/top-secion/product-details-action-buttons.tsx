import WishlistButton from "@/src/features/wishlist/components/shared/wishlist-button";
import AddToCartButton from "../../../../cart/components/shared/add-to-cart-button";
import CartItemQuantityControl from "@/src/features/cart/components/shared/cart-item-quantity-control";
import { isProductInWishlist } from "@/src/features/wishlist/services/wishlist-service";
import { getCartItem } from "@/src/features/cart/services/cart-services";

async function ProductDetailsActionButtons({ productId }: { productId: string }) {
  const isInWishlist = await isProductInWishlist(productId);
  const cartItem = await getCartItem(productId);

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
