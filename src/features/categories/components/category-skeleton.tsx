import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type ProductCardSkeletonProps = {
  categoryNumber?: number;
  categoryGridCols?: number;
};

export function CategorySkeleton({ categoryNumber, categoryGridCols }: ProductCardSkeletonProps) {
  return (
    <div className="mt-35 bg-[#F2F5F3] py-20">
      {categoryGridCols && categoryNumber ? (
        <div className={`flex wrapper flex-nowrap gap-5 justify-between`}>
          {Array.from({ length: categoryNumber }).map((_, i) => (
            <Card key={i} className="flex flex-col items-center justify-center p-6 rounded-2xl">
              <CardContent>
                <Skeleton className="w-20 h-20 mb-4" />
              </CardContent>
              <CardHeader>
                <Skeleton className="h-4 w-2/3 mb-1" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="flex flex-col items-center justify-center p-6 rounded-2xl">
          <CardContent>
            <Skeleton className="w-20 h-20 mb-4" />
          </CardContent>
          <CardHeader>
            <Skeleton className="h-4 w-2/3 mb-1" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
        </Card>
      )}
    </div>
  );
}
