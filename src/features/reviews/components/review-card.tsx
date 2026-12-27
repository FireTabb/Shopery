"use client";

import { useState, useTransition } from "react";
import { Star, MoreHorizontal, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { formatDate } from "@/src/lib/format-date";
import type { Review } from "../types/review";
import { deleteReviewAction } from "../actions/review-actions";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

type ReviewCardProps = {
  review: Review;
  isOwner: boolean;
};

export default function ReviewCard({ review, isOwner }: ReviewCardProps) {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      try {
        const result = await deleteReviewAction(review.id);

        if (!result.success) {
          toast.add({
            title: "Failed to delete review",
            description: getErrorMessage(result.error.code),
          });
          return;
        }

        setIsDeleteDialogOpen(false);

        toast.add({
          title: "Review deleted",
          description: "Your review has been deleted successfully.",
        });
      } catch {
        toast.add({
          title: "Failed to delete review",
          description: "Something went wrong. Please try again.",
        });
      }
    });
  };

  return (
    <div className="py-5 first:pt-0 flex flex-col gap-2.5">
      {/* User Info & Date */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 shrink-0" />

          <div className="flex flex-col gap-0.5">
            <span className="bms text-gray-900">
              {review.profile
                ? `${review.profile.firstName ?? ""} ${review.profile.lastName ?? ""}`.trim() ||
                  "Anonymous"
                : "Anonymous"}
            </span>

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

        <div className="flex items-center gap-2">
          <span className="bsr text-gray-400 whitespace-nowrap">
            {formatDate(review.createdAt, { includeTime: true })}
          </span>

          {isOwner && (
            <DropdownMenu>
              <DropdownMenuTrigger
                className="p-1 rounded-md hover:bg-gray-100 transition-colors"
                aria-label="Review options"
              >
                <MoreHorizontal className="w-5 h-5 text-gray-500" />
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  className="text-red-600 focus:text-red-600"
                  onClick={() => setIsDeleteDialogOpen(true)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete review
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* Review Text */}
      <p className="bmr text-gray-500 leading-relaxed">{review.text}</p>

      {/* Delete Confirmation */}
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={(open) => {
          if (!isPending) setIsDeleteDialogOpen(open);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete review?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this review? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>

            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700"
              disabled={isPending}
              onClick={handleDelete}
            >
              {isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
