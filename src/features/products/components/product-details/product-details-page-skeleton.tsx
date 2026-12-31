// components/products/product-details-page-skeleton.tsx
import { Skeleton } from "@/components/ui/skeleton";

function ProductDetailsPageSkeleton() {
  return (
    <div className="wrapper">
      {/* =========================================
          Top Section: Product Info
      ========================================= */}
      <div className="w-full">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 mb-8 lg:mb-16">
          {/* =========================================
              Left Section: Image Gallery
          ========================================= */}
          <div className="w-full lg:w-1/2 p-4 sm:p-6 lg:p-8 flex gap-3 sm:gap-4 lg:gap-6">
            {/* Thumbnails Sidebar */}
            <div className="flex flex-col items-center gap-2 shrink-0">
              <Skeleton className="w-7 h-7 rounded-md" />
              <div className="flex flex-col gap-2 sm:gap-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton
                    key={index}
                    className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-lg"
                  />
                ))}
              </div>
              <Skeleton className="w-7 h-7 rounded-md" />
            </div>

            {/* Main Image Display */}
            <Skeleton className="flex-1 min-h-75 lg:min-h-100 rounded-xl" />
          </div>

          {/* =========================================
              Right Section: Product Details
          ========================================= */}
          <div className="w-full lg:w-1/2 p-4 sm:p-6 lg:p-8 flex flex-col justify-center">
            {/* Head: Title & Stock Badge */}
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <Skeleton className="h-7 w-48 sm:w-64 rounded-md" />
              <Skeleton className="h-6 w-20 rounded-md" />
            </div>

            {/* Rating & Reviews */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Skeleton key={index} className="w-4 h-4 rounded-sm" />
                ))}
              </div>
              <Skeleton className="h-4 w-20 rounded-md ml-1" />
            </div>

            {/* Pricing Section */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Skeleton className="h-5 w-16 rounded-md" />
              <Skeleton className="h-6 w-20 rounded-md" />
              <Skeleton className="h-6 w-16 rounded-md" />
            </div>

            {/* Brand & Share Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-14 rounded-md" />
                <Skeleton className="h-4 w-24 rounded-md" />
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <Skeleton className="h-4 w-20 rounded-md" />
                {Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton key={index} className="w-8 h-8 rounded-full" />
                ))}
              </div>
            </div>

            <hr className="border-gray-100 mb-6" />

            {/* Description */}
            <div className="flex flex-col gap-2 mb-8">
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-3/4 rounded-md" />
            </div>

            {/* Action Buttons: Add to Cart / Quantity & Wishlist */}
            <div className="flex items-center gap-4 mb-8">
              <Skeleton className="h-12 w-40 rounded-full" />
              <Skeleton className="w-12 h-12 rounded-full" />
            </div>

            <hr className="border-gray-100 mb-6" />

            {/* Meta Data: Category & Tags */}
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <Skeleton className="h-4 w-20 rounded-md shrink-0" />
                <Skeleton className="h-4 w-32 rounded-md" />
              </div>
              <div className="flex items-start gap-2">
                <Skeleton className="h-4 w-12 rounded-md shrink-0" />
                <div className="flex flex-wrap gap-2">
                  <Skeleton className="h-4 w-16 rounded-md" />
                  <Skeleton className="h-4 w-20 rounded-md" />
                  <Skeleton className="h-4 w-14 rounded-md" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================
            Bottom Section: Tabs
        ========================================= */}
        <div className="w-full">
          {/* Tab Navigation */}
          <div className="flex items-center justify-center gap-4 sm:gap-8 border-b border-gray-100 mb-8">
            <div className="flex flex-col items-center gap-2 pb-3">
              <Skeleton className="h-5 w-24 sm:w-28 rounded-md" />
              <Skeleton className="h-0.5 w-full rounded-full" />
            </div>
            <div className="flex flex-col items-center gap-2 pb-3">
              <Skeleton className="h-5 w-24 sm:w-28 rounded-md" />
              <Skeleton className="h-0.5 w-full rounded-full opacity-0" />
            </div>
          </div>

          {/* Tab Content: Descriptions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16">
            {/* Left Column: Text */}
            <div className="flex flex-col gap-6">
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-5/6 rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-2/3 rounded-md" />
            </div>

            {/* Right Column: Image */}
            <Skeleton className="w-full h-75 lg:h-100 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPageSkeleton;
