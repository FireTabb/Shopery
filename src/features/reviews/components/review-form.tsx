"use client";
import { Star } from "lucide-react";

function ReviewForm() {
  return (
    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      {/* Rating Selector */}
      <div className="flex flex-col gap-1.5">
        <label className="bsm text-gray-700">Your Rating</label>
        {/* TODO: Add state for selected rating and onClick on stars */}
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <button
              key={i}
              type="button"
              className="p-0.5 hover:scale-110 transition-transform"
              aria-label={`Rate ${i + 1} star`}
            >
              <Star className="w-6 h-6 fill-[#FFB800] text-[#FFB800]" />
            </button>
          ))}
        </div>
      </div>

      {/* Comment Textarea */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="reviewComment" className="bsm text-gray-700">
          Your Review
        </label>
        <textarea
          id="reviewComment"
          name="comment"
          rows={4}
          placeholder="Share your thoughts about this product..."
          className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
        />
      </div>

      {/* Submit Button */}
      <div className="mt-1">
        <button
          type="submit"
          className="w-fit h-11 px-8 bg-primary text-white rounded-full bms hover:bg-hard-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Submit Review
        </button>
      </div>
    </form>
  );
}

export default ReviewForm;
