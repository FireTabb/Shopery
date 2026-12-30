import { Skeleton } from "@/components/ui/skeleton";

type CartPageSkeletonProps = {
  itemCount?: number;
};

function CartPageSkeleton({ itemCount = 3 }: CartPageSkeletonProps) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 sm:py-12">
      <div className="flex justify-center mb-6 md:mb-10">
        <Skeleton className="h-8 w-56 rounded-md" />
      </div>

      <div className="flex flex-col 2xl:flex-row gap-6 lg:gap-8 items-start">
        <div className="w-full lg:flex-1 bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="flex flex-col">
            {Array.from({ length: itemCount }).map((_, index) => (
              <div
                key={index}
                className="grid grid-cols-2 md:grid-cols-12 gap-4 items-center px-4 md:px-8 py-4 md:py-6 border-b border-gray-100 last:border-0"
              >
                <div className="col-span-2 md:col-span-12 flex items-center gap-4 md:gap-5 min-w-0">
                  <Skeleton className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl shrink-0" />
                  <div className="flex flex-col gap-2 flex-1">
                    <Skeleton className="h-4 w-36 rounded-md" />
                    <Skeleton className="h-3 w-20 rounded-md" />
                  </div>
                </div>

                <div className="md:col-span-2 flex flex-col gap-1">
                  <Skeleton className="h-3 w-12 rounded-md" />
                  <Skeleton className="h-4 w-16 rounded-md" />
                </div>

                <div className="md:col-span-4 flex flex-col gap-1">
                  <Skeleton className="h-3 w-16 rounded-md" />
                  <Skeleton className="h-10 w-28 rounded-full" />
                </div>

                <div className="md:col-span-3 flex flex-col gap-1">
                  <Skeleton className="h-3 w-16 rounded-md" />
                  <Skeleton className="h-4 w-20 rounded-md" />
                </div>

                <div className="md:col-span-3 flex justify-end">
                  <Skeleton className="w-9 h-9 md:w-8 md:h-8 rounded-full shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full 2xl:w-95 shrink-0 bg-white rounded-2xl border border-gray-200 p-6 md:p-8 lg:sticky lg:top-24">
          <Skeleton className="h-6 w-32 rounded-md mb-6" />

          <div className="flex flex-col gap-4 mb-6 border-b border-gray-100 pb-6">
            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-4 w-16 rounded-md" />
            </div>

            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-4 w-14 rounded-md" />
            </div>

            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-4 w-14 rounded-md" />
            </div>
          </div>

          <div className="flex flex-col gap-3 mb-8">
            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-28 rounded-md" />
              <Skeleton className="h-4 w-16 rounded-md" />
            </div>

            <div className="flex justify-between items-center">
              <Skeleton className="h-5 w-14 rounded-md" />
              <Skeleton className="h-6 w-20 rounded-md" />
            </div>
          </div>

          <Skeleton className="w-full h-14 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default CartPageSkeleton;
