import ReviewCard from "@/src/features/reviews/components/review-card";
import ReviewForm from "@/src/features/reviews/components/review-form";
import { Review } from "@/src/features/reviews/types/review";
import Link from "next/link";

type TabContentFeedbackProps = {
  reviews: Review[] | undefined;
  isSignedIn: boolean;
  productId: string;
  currentUserId: string | null;
};

function TabContentFeedback({
  reviews,
  isSignedIn,
  productId,
  currentUserId,
}: TabContentFeedbackProps) {
  if (!reviews || reviews.length === 0)
    return (
      <div className="flex flex-col divide-y w-full divide-gray-100">
        <span className="bmr text-gray-400 mb-10">No comment yet! write the first one.</span>

        {isSignedIn ? (
          <div className="mt-10 pt-8 border-t border-gray-100">
            <h4 className="bms text-gray-900 mb-4">Write a Review</h4>
            <ReviewForm productId={productId} />
          </div>
        ) : (
          <div className="w-full py-20 border border-green-gray-1 ">
            <p className="text-center bgr">
              Login to your account to write a comment!{" "}
              <Link href="/login" className="text-primary hover:text-hard-primary">
                Login
              </Link>
            </p>
          </div>
        )}
      </div>
    );

  return (
    <div className="w-full mx-auto py-6">
      {/* =========================================
        Reviews List
        ========================================= */}
      <div className="flex flex-col divide-y divide-gray-100">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} isOwner={review.userId === currentUserId} />
        ))}
      </div>

      {/* =========================================
        Load More Button
        ========================================= */}
      <div className="mt-4">
        {/* TODO: Add onClick handler to load more reviews */}
        <button
          type="button"
          className="px-6 py-2.5 rounded-full bg-primary/10 text-primary bss hover:bg-primary hover:text-white transition-colors"
        >
          Load More
        </button>
      </div>

      {/* =========================================
        Add Review Form (Logged-in Users Only)
        ========================================= */}
      <div className="mt-10 pt-8 border-t border-gray-100">
        <h4 className="bms text-gray-900 mb-4">Write a Review</h4>

        <ReviewForm productId={productId} />
      </div>
    </div>
  );
}

export default TabContentFeedback;
