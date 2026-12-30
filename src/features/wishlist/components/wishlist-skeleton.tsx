import { Skeleton } from "@/components/ui/skeleton";

type WishlistPageSkeletonProps = {
  itemCount?: number;
};

function WishlistPageSkeleton({ itemCount = 4 }: WishlistPageSkeletonProps) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 sm:py-12">
      <div className="flex justify-center mb-6 md:mb-10">
        <Skeleton className="h-8 w-48 rounded-md" />
      </div>

      <div className="w-full bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="hidden xl:grid xl:grid-cols-12 gap-4 px-8 py-5 border-b border-gray-100 bg-gray-50/50">
          <Skeleton className="xl:col-span-4 h-4 w-24 rounded-md" />
          <Skeleton className="xl:col-span-2 h-4 w-16 rounded-md" />
          <Skeleton className="xl:col-span-2 h-4 w-28 rounded-md" />
          <div className="xl:col-span-4" />
        </div>

        <div className="flex flex-col">
          {Array.from({ length: itemCount }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center px-4 md:px-8 py-4 md:py-6 border-b border-gray-100 last:border-0"
            >
              <div className="md:col-span-12 xl:col-span-4 flex items-center gap-4 md:gap-5 min-w-0">
                <Skeleton className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl shrink-0" />
                <div className="flex flex-col gap-2 flex-1">
                  <Skeleton className="h-4 w-36 rounded-md" />
                  <Skeleton className="h-3 w-24 rounded-md" />
                </div>
              </div>

              <div className="md:col-span-3 xl:col-span-2 flex items-center gap-2">
                <Skeleton className="h-4 w-16 rounded-md" />
                <Skeleton className="h-4 w-14 rounded-md" />
              </div>

              <div className="md:col-span-3 xl:col-span-2">
                <Skeleton className="h-8 w-24 rounded-md" />
              </div>

              <div className="md:col-span-6 xl:col-span-4 flex h-10 w-full items-center gap-3 md:gap-4 justify-end">
                <Skeleton className="h-10 flex-1 rounded-full" />
                <Skeleton className="w-9 h-9 md:w-8 md:h-8 rounded-full shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WishlistPageSkeleton;
