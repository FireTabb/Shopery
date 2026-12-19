import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/src/features/products/components/product-card/add-to-cart-button";
import QuickViewButton from "@/src/features/products/components/product-card/quick-view-button";
import WishlistButton from "@/src/features/wishlist/components/shared/wishlist-button";
import { getCartItem } from "@/src/features/cart/services/cart-services";

import type { Product } from "../../types/product";
import { isNewProduct } from "../../product-age.util";
import { isProductInWishlist } from "@/src/features/wishlist/services/wishlist-service";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

type ProductCardProps = {
  product: Product;
};

async function ProductCard({ product }: ProductCardProps) {
  if (!product) return;
  const primaryImage = product.images.find((image) => image.isPrimary === true);

  let isInWishlist;
  let isInCart;
  try {
    isInWishlist = await isProductInWishlist(product.id);
    isInCart = await getCartItem(product.id);
  } catch (error) {
    if (error instanceof AppError)
      return (
        <section className="wrapper mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );

    throw error;
  }

  return (
    <article className="group relative w-full max-w-78 bg-white border border-gray-1 rounded-lg p-4 transition-all duration-300 hover:border-primary hover:shadow-[0_0_15px_rgba(0,178,7,0.15)] flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="absolute inset-0 z-10 rounded-lg"
        aria-label={product.name}
      />

      {/* badg */}
      <div className="absolute top-4 left-4 z-1">
        {product.discountPercentage && (
          <span className="bsr py-1 px-2 rounded-lg bg-red-500/80 text-white">
            Sale {product.discountPercentage}%
          </span>
        )}
        {product.stockQuantity === 0 && (
          <span className="bsr py-1 px-2 rounded-lg bg-gray-9 text-white">Out of Stock</span>
        )}
        {isNewProduct(product.createdAt) && (
          <span className="bsr py-1 px-2 rounded-lg bg-warning text-white">
            Sale {product.discountPercentage}%
          </span>
        )}
      </div>

      {/* Image Container */}
      <div className="relative w-full aspect-square mb-4 flex items-center justify-center p-4">
        {primaryImage?.imageUrl ? (
          <Image
            src={primaryImage.imageUrl}
            alt={product.name}
            width={250}
            height={250}
            className="object-contain transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="object-contain transition-transform duration-300 group-hover:scale-105"></div>
        )}
      </div>

      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
        <WishlistButton productId={product.id} isInWishlist={isInWishlist} />
        <QuickViewButton productId={product.id} />
      </div>

      {/* Product Details */}
      <div className="mt-auto">
        <h3 className="bss text-gray-6 mb-1 line-clamp-1">{product.name}</h3>
        <div className="flex items-center justify-between mt-2">
          <div className="flex flex-col">
            <div className="flex gap-1">
              {product.discountedPrice ? (
                <>
                  <span className="bms text-gray-9">${product.discountedPrice}</span>
                  <span className="bmr text-gray-400 line-through">${product.price}</span>
                </>
              ) : (
                <span className="bms font-semibold text-gray-9">${product.price.toFixed(2)}</span>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-0.5 mt-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-3.5 h-3.5 ${i < product.rating ? "text-warning fill-current" : "text-gray-2 fill-current"}`}
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>

          <div className="relative z-20">
            <AddToCartButton productId={product.id} isInCart={!!isInCart?.quantity} />
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
