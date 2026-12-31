import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/src/features/products/components/product-card/add-to-cart-button";
import QuickViewButton from "@/src/features/products/components/product-card/quick-view-button";
import WishlistButton from "@/src/features/wishlist/components/shared/wishlist-button";

import type { Product } from "../../types/product";
import { isNewProduct } from "../../product-age.util";
import ProductRating from "../shared/product-rating";

type ProductCardProps = {
  product: Product;
  isInWishlist: boolean;
  isInCart: boolean;
};

function ProductCard({ product, isInWishlist, isInCart }: ProductCardProps) {
  if (!product) return;
  const primaryImage = product.images.find((image) => image.isPrimary === true);

  return (
    <article className="group relative w-full max-w-78 bg-white border border-gray-1 rounded-lg p-3 sm:p-4 transition-all duration-300 hover:border-primary hover:shadow-[0_0_15px_rgba(0,178,7,0.15)] flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="absolute inset-0 z-10 rounded-lg"
        aria-label={product.name}
      />

      {/* badg */}
      <div className="absolute top-2 sm:top-4 left-2 sm:left-4 z-1 flex flex-col gap-1 items-start">
        {product.discountPercentage && (
          <span className="bsr py-1 px-2 rounded-lg bg-red-500/80 text-white">
            Sale {product.discountPercentage}%
          </span>
        )}
        {product.stockQuantity === 0 && (
          <span className="bsr py-1 px-2 rounded-lg bg-gray-9 text-white">Out of Stock</span>
        )}
        {isNewProduct(product.createdAt) && (
          <span className="bsr py-1 px-2 rounded-lg bg-warning text-white">New</span>
        )}
      </div>

      {/* Image Container */}
      <div className="relative w-full aspect-square mb-4 flex items-center justify-center p-2 sm:p-4">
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

      {/* Action buttons: always visible on mobile, hover-only on md+ */}
      <div className="absolute top-2 sm:top-4 right-2 sm:right-4 z-20 flex flex-col gap-2 transition-all duration-300 md:opacity-0 md:translate-x-2 md:group-hover:opacity-100 md:group-hover:translate-x-0">
        <WishlistButton productId={product.id} isInWishlist={isInWishlist} />
        <QuickViewButton productId={product.id} />
      </div>

      {/* Product Details */}
      <div className="mt-auto">
        <h3 className="bss text-gray-6 mb-1 line-clamp-1">{product.name}</h3>
        <div className="flex flex-col gap-2 mt-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col min-w-0 flex-1">
            <div className="flex gap-1 flex-wrap">
              {product.discountedPrice ? (
                <>
                  <span className="bms text-gray-9">${product.discountedPrice}</span>
                  <span className="bmr text-gray-400 line-through">${product.price}</span>
                </>
              ) : (
                <span className="bms font-semibold text-gray-9">${product.price.toFixed(2)}</span>
              )}
            </div>
            <ProductRating rating={product.rating} reviewCount={product.reviewCount} />
          </div>
          <div className="relative z-20 shrink-0 self-end sm:self-auto">
            <AddToCartButton productId={product.id} isInCart={isInCart} />
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
