import { Skeleton } from "@/components/ui/skeleton";

function LoginFormSkeleton() {
  return (
    <div className="w-full flex justify-center items-center py-8 sm:py-10 px-4">
      <div className="w-full max-w-130 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 md:p-10">
        {/* Title */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <Skeleton className="h-9 w-24 rounded-md" />
        </div>

        {/* Form */}
        <div className="flex flex-col gap-4 sm:gap-5">
          {/* Email */}
          <Skeleton className="h-12 w-full rounded-lg" />

          {/* Password */}
          <Skeleton className="h-12 w-full rounded-lg" />

          {/* Forgot password link */}
          <Skeleton className="h-4 w-44 rounded-md" />

          {/* Submit button */}
          <Skeleton className="h-12 w-full rounded-full mt-1 sm:mt-2" />
        </div>

        {/* Footer */}
        <div className="mt-6 sm:mt-8 flex justify-center">
          <Skeleton className="h-4 w-52 rounded-md" />
        </div>
      </div>
    </div>
  );
}

export default LoginFormSkeleton;
