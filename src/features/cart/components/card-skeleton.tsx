import { Skeleton } from "@/components/ui/skeleton";

type CartPageSkeletonProps = {
  itemCount?: number;
};

function CartPageSkeleton({ itemCount = 3 }: CartPageSkeletonProps) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      {/* Page Title */}
      <div className="flex justify-center mb-10">
        <Skeleton className="h-8 w-56 rounded-md" />
      </div>

      <div className="flex flex-col 2xl:flex-row gap-8 items-start">
        {/* =========================================
            Left Section: Cart Items List
        ========================================= */}
        <div className="w-full lg:flex-1 bg-white rounded-2xl border border-gray-200 overflow-hidden">
          {/* Table Header (Hidden on mobile) */}
          <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 px-8 py-5 border-b border-gray-100 bg-gray-50/50">
            <Skeleton className="h-4 w-24 rounded-md" />
            <Skeleton className="h-4 w-16 rounded-md" />
            <Skeleton className="h-4 w-20 rounded-md" />
            <Skeleton className="h-4 w-20 rounded-md" />
            <Skeleton className="h-4 w-8 rounded-md" />
          </div>

          {/* Cart Items */}
          <div className="flex flex-col">
            {Array.from({ length: itemCount }).map((_, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 items-center px-6 md:px-8 py-6 border-b border-gray-100 last:border-0"
              >
                {/* Product Image & Name */}
                <div className="flex items-center gap-5">
                  <Skeleton className="w-20 h-20 rounded-xl shrink-0" />
                  <div className="flex flex-col gap-2 flex-1">
                    <Skeleton className="h-4 w-36 rounded-md" />
                    <Skeleton className="h-3 w-20 rounded-md" />
                  </div>
                </div>

                {/* Unit Price */}
                <div>
                  <Skeleton className="h-4 w-16 rounded-md" />
                </div>

                {/* Quantity Selector */}
                <div>
                  <Skeleton className="h-10 w-28 rounded-full" />
                </div>

                {/* Subtotal */}
                <div>
                  <Skeleton className="h-4 w-20 rounded-md" />
                </div>

                {/* Remove Button */}
                <div>
                  <Skeleton className="w-8 h-8 rounded-full shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================
            Right Section: Cart Summary
        ========================================= */}
        <div className="w-full 2xl:w-95 shrink-0 bg-white rounded-2xl border border-gray-200 p-6 md:p-8 sticky top-24">
          {/* Summary Title */}
          <Skeleton className="h-6 w-32 rounded-md mb-6" />

          {/* Price Breakdown */}
          <div className="flex flex-col gap-4 mb-6 border-b border-gray-100 pb-6">
            {/* Subtotal */}
            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-4 w-16 rounded-md" />
            </div>

            {/* Shipping */}
            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-4 w-14 rounded-md" />
            </div>

            {/* Discount */}
            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-4 w-14 rounded-md" />
            </div>
          </div>

          {/* Final Totals */}
          <div className="flex flex-col gap-3 mb-8">
            {/* Original Price */}
            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-28 rounded-md" />
              <Skeleton className="h-4 w-16 rounded-md" />
            </div>

            {/* Total */}
            <div className="flex justify-between items-center">
              <Skeleton className="h-5 w-14 rounded-md" />
              <Skeleton className="h-6 w-20 rounded-md" />
            </div>
          </div>

          {/* Checkout Button */}
          <Skeleton className="w-full h-14 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default CartPageSkeleton;