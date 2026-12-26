import type { Metadata } from "next";
import WishlistPageContent from "@/src/features/wishlist/components/wishlist-page-content";
import WishlistPageSkeleton from "@/src/features/wishlist/components/wishlist-skeleton";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "My Wishlist",
  description: "View and manage your favorite products saved on Shopery.",
  robots: {
    index: false,
    follow: true,
  },
};

function wishlistPage() {
  return (
    <Suspense fallback={<WishlistPageSkeleton />}>
      <WishlistPageContent />
    </Suspense>
  );
}

export default wishlistPage;