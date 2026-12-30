import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type CategorySkeletonProps = {
  categoryNumber?: number;
  categoryGridCols?: number;
};

function CategoryCardSkeleton() {
  return (
    <Card className="flex flex-col items-center justify-center p-4 md:p-6 rounded-2xl overflow-hidden">
      <CardContent>
        <Skeleton className="w-16 h-16 md:w-20 md:h-20 mb-3 md:mb-4 rounded-md" />
      </CardContent>
      <CardHeader>
        <Skeleton className="h-4 w-2/3 mb-1 rounded-md" />
        <Skeleton className="h-4 w-1/2 rounded-md" />
      </CardHeader>
    </Card>
  );
}

export function CategorySkeleton({ categoryNumber, categoryGridCols }: CategorySkeletonProps) {
  return (
    <div className="mt-16 md:mt-35 bg-[#F2F5F3] py-10 md:py-20">
      {categoryGridCols && categoryNumber ? (
        // هم‌شکل با TopCategoriesSlider: روی موبایل ۲ آیتم، md ۴، lg ۶
        // (overflow-hidden چون اسکلتون نباید اسکرول‌پذیر باشه)
        <div className="wrapper flex flex-nowrap gap-2 sm:gap-4 overflow-hidden">
          {Array.from({ length: categoryNumber }).map((_, i) => (
            <div
              key={i}
              className="flex-[0_0_50%] md:flex-[0_0_25%] lg:flex-[0_0_calc(100%/6)] min-w-0"
            >
              <CategoryCardSkeleton />
            </div>
          ))}
        </div>
      ) : (
        <div className="wrapper">
          <CategoryCardSkeleton />
        </div>
      )}
    </div>
  );
}
