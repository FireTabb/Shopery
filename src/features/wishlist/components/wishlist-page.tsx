import type { WishlistItem } from "../types/wishlist";
import Image from "next/image";
import WishlistPageActionButtons from "./wishlist-page-action-buttons";
import Link from "next/link";

type WishlistPageProps = {
  wishlist: WishlistItem[];
};

function WishListPage({ wishlist }: WishlistPageProps) {
  return (
    <div className="w-full px-4 py-8 sm:py-12">
      <h2 className="h5s text-center text-gray-900 mb-6 md:mb-10">My Wishlist</h2>

      {wishlist?.length !== 0 ? (
        <div className="w-full bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="hidden xl:grid xl:grid-cols-12 gap-4 px-8 py-5 border-b border-gray-100 bg-gray-50/50">
            <span className="xl:col-span-4 bts text-gray-500 uppercase tracking-wider">
              Product
            </span>
            <span className="xl:col-span-2 bts text-gray-500 uppercase tracking-wider">Price</span>
            <span className="xl:col-span-2 bts text-gray-500 uppercase tracking-wider">
              Stock Status
            </span>
            <span className="xl:col-span-4"></span>
          </div>

          <div className="flex flex-col">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center px-4 md:px-8 py-4 md:py-6 border-b border-gray-100 last:border-0 hover:bg-gray-50/30 transition-colors"
              >
                <div className="md:col-span-12 xl:col-span-4 flex items-center gap-4 md:gap-5 min-w-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 rounded-xl overflow-hidden relative shrink-0">
                    <Image
                      width={100}
                      height={100}
                      src={item.image?.imageUrl || "/images/default.png"}
                      alt={item.image?.altText || "product_image"}
                      className="w-full h-full object-contain mix-blend-multiply p-2"
                    />
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <Link
                      href={`/products/${item.slug}`}
                      className="bgr text-gray-900 font-medium hover:text-primary transition-colors cursor-pointer wrap-break-word"
                    >
                      {item.name}
                    </Link>
                  </div>
                </div>

                <div className="md:col-span-3 xl:col-span-2 flex items-center gap-2">
                  {item.discountedPrice ? (
                    <>
                      <span className="bms text-gray-900">${item.discountedPrice.toFixed(2)}</span>
                      <span className="bsr text-gray-400 line-through">
                        ${item.price.toFixed(2)}
                      </span>
                    </>
                  ) : (
                    <span className="bms text-gray-900">${item.price.toFixed(2)}</span>
                  )}
                </div>

                <div className="md:col-span-3 xl:col-span-2">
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

                <div className="md:col-span-6 xl:col-span-4">
                  <WishlistPageActionButtons productId={item.id} isInStock={!!item.stockQuantity} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="font-poppins text-gray-9 font-normal w-full text-center text-3xl sm:text-4xl md:text-5xl lg:text-[72px]">
          No Product Wishlisted
        </div>
      )}
    </div>
  );
}

export default WishListPage;
