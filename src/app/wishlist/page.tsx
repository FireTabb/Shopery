import WishlistPageContent from "@/src/features/wishlist/components/wishlist-page-content";
import WishlistPageSkeleton from "@/src/features/wishlist/components/wishlist-skeleton";
import { Suspense } from "react";

function wishlistPage() {
  return (
    <Suspense fallback={<WishlistPageSkeleton />}>
      <WishlistPageContent />;
    </Suspense>
  );
}

export default wishlistPage;
