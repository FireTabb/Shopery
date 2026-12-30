"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import StarRating from "./StarRating";
import { reviewSchema, type ReviewFormValues } from "../schema/review-schema";
import { createReviewAction } from "../actions/review-actions";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { toast } from "@/components/ui/toast";

type ReviewFormProps = {
  productId: string;
};

function ReviewForm({ productId }: ReviewFormProps) {
  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      productId,
      rate: 0,
      text: "",
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  const rate = useWatch({
    control: form.control,
    name: "rate",
  });

  const onSubmit = async (values: ReviewFormValues) => {
    clearErrors("root.server");

    try {
      const result = await createReviewAction(values);

      if (!result.success) {
        setError("root.server", {
          message: getErrorMessage(result.error.code),
        });
        return;
      }

      reset();

      toast.add({
        title: "Review added",
        description: "Review is added for this product",
      });
    } catch {
      setError("root.server", {
        message: "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
      {/* Rating Selector */}
      <div className="flex flex-col gap-1.5">
        <label className="bsm text-gray-700">Your Rating</label>

        <StarRating
          maxRating={5}
          value={rate}
          onSetRating={(rate) =>
            setValue("rate", rate, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
          size={25}
        />

        {errors.rate && <p className="text-sm text-red-500">{errors.rate.message}</p>}
      </div>

      {/* Comment Textarea */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="text" className="bsm text-gray-700">
          Your Review
        </label>

        <textarea
          id="text"
          rows={4}
          placeholder="Share your thoughts about this product..."
          className="w-full bmr px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
          {...register("text")}
        />

        {errors.text && <p className="text-sm text-red-500">{errors.text.message}</p>}
      </div>

      {/* Submit Button */}
      <div className="mt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-fit h-11 px-8 bg-primary text-white rounded-full bms hover:bg-hard-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          {isSubmitting ? "Submitting..." : "Submit Review"}
        </button>

        {errors.root?.server && (
          <p className="text-sm text-red-500">{errors.root.server.message}</p>
        )}
      </div>
    </form>
  );
}

export default ReviewForm;
