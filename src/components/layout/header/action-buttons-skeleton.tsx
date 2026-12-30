import { Skeleton } from "@/components/ui/skeleton";

function ActionButtonsSkeleton() {
  return (
    <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
      <div className="flex items-center gap-3 sm:gap-4 md:gap-5">
        {/* Wishlist Icon + Badge */}
        <div className="relative">
          <Skeleton className="w-6 h-6 rounded-md" />
          <Skeleton className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full border-2 border-white" />
        </div>

        {/* Cart Icon + Badge */}
        <div className="relative">
          <Skeleton className="w-6 h-6 rounded-md" />
          <Skeleton className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full border-2 border-white" />
        </div>

        {/* Profile Dropdown */}
        <Skeleton className="w-10 h-10 rounded-full" />
      </div>
    </div>
  );
}

export default ActionButtonsSkeleton;
