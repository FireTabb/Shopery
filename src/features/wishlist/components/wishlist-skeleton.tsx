import { Skeleton } from "@/components/ui/skeleton";

type WishlistPageSkeletonProps = {
  itemCount?: number;
};

function WishlistPageSkeleton({ itemCount = 4 }: WishlistPageSkeletonProps) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      {/* Page Title */}
      <div className="flex justify-center mb-10">
        <Skeleton className="h-8 w-48 rounded-md" />
      </div>

      {/* Main Container */}
      <div className="w-full bg-white rounded-2xl border border-gray-200 overflow-hidden">
        {/* =========================================
            Table Header (Hidden on mobile)
        ========================================= */}
        <div className="hidden md:grid grid-cols-4 gap-4 px-8 py-5 border-b border-gray-100 bg-gray-50/50">
          <Skeleton className="h-4 w-24 rounded-md" />
          <Skeleton className="h-4 w-16 rounded-md" />
          <Skeleton className="h-4 w-28 rounded-md" />
          <Skeleton className="h-4 w-16 rounded-md justify-self-end" />
        </div>

        {/* =========================================
            Wishlist Items List
        ========================================= */}
        <div className="flex flex-col">
          {Array.from({ length: itemCount }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center px-6 md:px-8 py-6 border-b border-gray-100 last:border-0"
            >
              {/* Product Info */}
              <div className="flex items-center gap-5">
                <Skeleton className="w-20 h-20 rounded-xl shrink-0" />
                <div className="flex flex-col gap-2 flex-1">
                  <Skeleton className="h-4 w-36 rounded-md" />
                  <Skeleton className="h-3 w-24 rounded-md" />
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-16 rounded-md" />
                <Skeleton className="h-4 w-14 rounded-md" />
              </div>

              {/* Stock Status */}
              <div>
                <Skeleton className="h-8 w-24 rounded-md" />
              </div>

              {/* Actions: Add to Cart & Remove */}
              <div className="flex h-10 px-6 items-center gap-4 justify-end">
                <Skeleton className="h-10 w-32 rounded-full" />
                <Skeleton className="w-8 h-8 rounded-full shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WishlistPageSkeleton;
