import { Skeleton } from "@/components/ui/skeleton";

function RegisterFormSkeleton() {
  return (
    <div className="w-full flex justify-center items-center py-8 sm:py-10 px-4">
      <div className="w-full max-w-130 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 md:p-10">
        <div className="flex justify-center mb-6 sm:mb-8">
          <Skeleton className="h-9 w-48 rounded-md" />
        </div>

        <div className="flex flex-col gap-4 sm:gap-5">
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />

          <Skeleton className="h-12 w-full rounded-full mt-1 sm:mt-2" />
        </div>

        <div className="mt-6 sm:mt-8 flex justify-center">
          <Skeleton className="h-4 w-56 rounded-md" />
        </div>
      </div>
    </div>
  );
}

export default RegisterFormSkeleton;
