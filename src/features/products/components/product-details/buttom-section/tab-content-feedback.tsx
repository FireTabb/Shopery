import ReviewForm from "@/src/features/reviews/components/review-form";
import { Review } from "@/src/features/reviews/types/review";
import { formatDate } from "@/src/lib/format-date";
import { Star } from "lucide-react";
import Link from "next/link";

type TabContentFeedbackProps = {
  reviews: Review[] | undefined;
  isSignedIn: boolean;
  productId: string;
};

function TabContentFeedback({ reviews, isSignedIn, productId }: TabContentFeedbackProps) {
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
        {/* TODO: Map through your reviews data here */}
        {reviews.map((review) => (
          <div key={review.id} className="py-5 first:pt-0 flex flex-col gap-2.5">
            {/* Top Row: User Info & Date */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 shrink-0"></div>
                <div className="flex flex-col gap-0.5">
                  <span className="bms text-gray-900">{`${review.profile?.firstName} ${review.profile?.lastName}`}</span>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < review.rate
                            ? "fill-[#FFB800] text-[#FFB800]"
                            : "fill-gray-200 text-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <span className="bsr text-gray-400 whitespace-nowrap">
                {formatDate(review.createdAt, { includeTime: true })}
              </span>
            </div>

            {/* Review Text */}
            <p className="bmr text-gray-500 leading-relaxed">{review.text}</p>
          </div>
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
