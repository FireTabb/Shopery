import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type ProductCardSkeletonProps = {
  productNumber: number;
  productGridCols: number;
};

// کلاس‌های ثابت برای Tailwind v4 (کلاس داینامیک `grid-cols-${n}` تولید نمی‌شود)
const RESPONSIVE_GRID: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
  5: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5",
};

function gridClassesFor(cols: number) {
  return RESPONSIVE_GRID[cols] ?? RESPONSIVE_GRID[4];
}

function ProductCardSkeleton() {
  return (
    <Card className="w-full max-w-78 overflow-hidden">
      <CardContent>
        <Skeleton className="w-full aspect-square mb-4 rounded-md" />
      </CardContent>
      <CardHeader>
        <Skeleton className="h-4 w-2/3 rounded-md" />
        <Skeleton className="h-4 w-1/2 rounded-md" />
      </CardHeader>
    </Card>
  );
}

export function ProductSkeleton({
  productNumber = 1,
  productGridCols = 4,
}: ProductCardSkeletonProps) {
  const gridClasses = gridClassesFor(productGridCols);

  return (
    <div className="wrapper mt-16 md:mt-35">
      {productGridCols ? (
        <div className={`grid ${gridClasses} gap-4 sm:gap-6 lg:gap-8`}>
          {Array.from({ length: productNumber }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <ProductCardSkeleton />
      )}
    </div>
  );
}
