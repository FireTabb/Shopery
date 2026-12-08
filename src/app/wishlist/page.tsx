import WishlistPageContent from "@/src/features/wishlist/components/wishlist-page-content";
import { Suspense } from "react";

function wishlistPage() {
  return (
    <Suspense fallback={<p className="wrapper">Loading...</p>}>
      <WishlistPageContent />;
    </Suspense>
  );
}

export default wishlistPage;
