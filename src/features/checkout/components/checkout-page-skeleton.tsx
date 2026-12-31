import { Skeleton } from "@/components/ui/skeleton";

type CheckoutPageSkeletonProps = {
  itemCount?: number;
};

function CheckoutFormSkeleton() {
  return (
    <div className="w-full lg:w-[60%] flex flex-col gap-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <Skeleton className="h-6 w-48 rounded-md mb-6" />

        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-28 rounded-md" />
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-24 rounded-md" />
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-24 rounded-md" />
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-24 rounded-md" />
            <Skeleton className="h-12 w-full rounded-lg" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-16 rounded-md" />
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-12 rounded-md" />
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-16 rounded-md" />
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 mt-2">
            <Skeleton className="h-4 w-40 rounded-md" />
            <Skeleton className="h-24 w-full rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckoutOrderSummarySkeleton({ itemCount }: { itemCount: number }) {
  return (
    <div className="w-full lg:w-[40%] shrink-0 lg:sticky lg:top-24">
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <Skeleton className="h-6 w-40 rounded-md mb-6" />

        <div className="flex flex-col gap-4 mb-6 max-h-75 overflow-y-auto pr-2">
          {Array.from({ length: itemCount }).map((_, index) => (
            <div key={index} className="flex items-center gap-4">
              <Skeleton className="w-16 h-16 rounded-lg shrink-0" />
              <div className="flex-1 flex flex-col gap-1.5">
                <Skeleton className="h-4 w-32 rounded-md" />
                <Skeleton className="h-3 w-14 rounded-md" />
              </div>
              <Skeleton className="h-4 w-16 rounded-md" />
            </div>
          ))}
        </div>

        <div className="h-px w-full bg-gray-100 mb-6" />

        <div className="flex flex-col gap-3 mb-6">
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

        <div className="h-px w-full bg-gray-100 mb-4" />

        <div className="flex justify-between items-center mb-8">
          <Skeleton className="h-5 w-14 rounded-md" />
          <Skeleton className="h-6 w-20 rounded-md" />
        </div>

        <Skeleton className="h-9 w-52 rounded-md mb-6" />

        <div className="flex flex-col gap-4 mb-8">
          <div className="flex items-center gap-3">
            <Skeleton className="w-5 h-5 rounded-full shrink-0" />
            <Skeleton className="h-4 w-36 rounded-md" />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="w-5 h-5 rounded-full shrink-0" />
            <Skeleton className="h-4 w-16 rounded-md" />
          </div>
        </div>

        <Skeleton className="h-14 w-full rounded-full" />

        <div className="mt-4 flex justify-center">
          <Skeleton className="h-4 w-32 rounded-md" />
        </div>
      </div>
    </div>
  );
}

function CheckoutPageSkeleton({ itemCount = 2 }: CheckoutPageSkeletonProps) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <CheckoutFormSkeleton />
        <CheckoutOrderSummarySkeleton itemCount={itemCount} />
      </div>
    </div>
  );
}

export default CheckoutPageSkeleton;
