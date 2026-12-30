import type { WishlistItem } from "../types/wishlist";
import Image from "next/image";
import WishlistPageActionButtons from "./wishlist-page-action-buttons";
import Link from "next/link";

type WishlistPageProps = {
  wishlist: WishlistItem[];
};

function WishListPage({ wishlist }: WishlistPageProps) {
  return (
    <div className="w-full px-4 py-12">
      {/* Page Title */}
      <h2 className="h5s text-center text-gray-900 mb-10">My Wishlist</h2>

      {/* Main Container */}
      {wishlist?.length !== 0 ? (
        <div className="w-full bg-white rounded-2xl border border-gray-200 overflow-hidden">
          {/* =========================================
          Table Header (Hidden on mobile)
          ========================================= */}
          <div className="hidden md:grid grid-cols-4 gap-4 px-8 py-5 border-b border-gray-100 bg-gray-50/50">
            <span className="bts text-gray-500 uppercase tracking-wider">Product</span>
            <span className="bts text-gray-500 uppercase tracking-wider">Price</span>
            <span className="bts text-gray-500 uppercase tracking-wider">Stock Status</span>
            <span className="w-24"></span>
          </div>

          {/* =========================================
          Wishlist Items List
          ========================================= */}

          <div className="flex flex-col">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center px-6 md:px-8 py-6 border-b border-gray-100 last:border-0 hover:bg-gray-50/30 transition-colors"
              >
                {/* Product Info */}
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden relative shrink-0">
                    <Image
                      width={100}
                      height={100}
                      src={item.image?.imageUrl || "/images/default.png"}
                      alt={item.image?.altText || "product_image"}
                      className="w-full h-full object-contain mix-blend-multiply p-2"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <Link
                      href={`/products/${item.slug}`}
                      className="bgr text-gray-900 font-medium hover:text-primary transition-colors cursor-pointer"
                    >
                      {item.name}
                    </Link>
                  </div>
                </div>

                {/* Price */}
                {item.discountedPrice ? (
                  <div className="flex items-center gap-2">
                    <span className="bms text-gray-900">${item.discountedPrice.toFixed(2)}</span>
                    <span className="bsr text-gray-400 line-through">${item.price.toFixed(2)}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="bms text-gray-900">${item.price.toFixed(2)}</span>
                  </div>
                )}

                {/* Stock Status */}
                <div>
                  {item.stockQuantity ? (
                    <span className="inline-flex items-center justify-center bts text-primary bg-primary/10 px-3 py-1.5 rounded-md">
                      In Stock
                    </span>
                  ) : (
                    <span className="inline-flex items-center justify-center bts text-red-500 bg-red-50 px-3 py-1.5 rounded-md">
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* Actions: Add to Cart & Remove */}
                <WishlistPageActionButtons productId={item.id} isInStock={!!item.stockQuantity} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="d1r w-full text-center">No Product Wishlisted</div>
      )}
    </div>
  );
}

export default WishListPage;
