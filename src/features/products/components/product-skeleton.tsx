import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type ProductCardSkeletonProps = {
  productNumber: number;
  productGridCols: number;
};

export function ProductSkeleton({
  productNumber = 1,
  productGridCols = 4,
}: ProductCardSkeletonProps) {
  return (
    <div className="wrapper mt-35">
      {productGridCols ? (
        <div
          className={`grid grid-cols-${productGridCols - 3} sm:grid-cols-${productGridCols - 2} md:grid-cols-${productGridCols - 1} lg:grid-cols-${productGridCols} gap-8`}
        >
          {Array.from({ length: productNumber }).map((_, i) => (
            <Card key={i} className="w-full max-w-78">
              <CardContent>
                <Skeleton className="relative w-full aspect-square mb-4 flex items-center justify-center p-4" />
              </CardContent>
              <CardHeader>
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="w-full max-w-78">
          <CardContent>
            <Skeleton className="relative w-full aspect-square mb-4 flex items-center justify-center p-4" />
          </CardContent>
          <CardHeader>
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
        </Card>
      )}
    </div>
  );
}
