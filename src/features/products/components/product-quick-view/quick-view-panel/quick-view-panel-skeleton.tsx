"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useProductQuickView } from "../quick-view-contex/use-product-quick-view";

function QuickViewPanelSkeleton() {
  const { closeQuickView } = useProductQuickView();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeQuickView]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={closeQuickView}
    >
      <div
        className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl flex flex-col lg:flex-row overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full text-gray-500 hover:text-red-500 hover:bg-gray-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left Section: Image Gallery */}
        <div className="w-full lg:w-1/2 p-6 lg:p-8 flex gap-4 lg:gap-6">
          {/* Thumbnails Sidebar */}
          <div className="flex flex-col items-center gap-2 shrink-0">
            <Skeleton className="w-7 h-7 rounded-md" />
            <div className="flex flex-col gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="w-16 h-16 lg:w-20 lg:h-20 rounded-lg" />
              ))}
            </div>
            <Skeleton className="w-7 h-7 rounded-md" />
          </div>

          {/* Main Image Display */}
          <Skeleton className="flex-1 min-h-75 lg:min-h-100 rounded-xl" />
        </div>

        {/* Right Section: Product Details */}
        <div className="w-full lg:w-1/2 p-6 lg:p-8 flex flex-col justify-center">
          {/* Head: Title & Stock Badge */}
          <div className="flex items-center gap-3 mb-2">
            <Skeleton className="h-9 w-64 rounded-md" />
            <Skeleton className="h-6 w-20 rounded-md" />
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="w-5 h-5 rounded-sm" />
            ))}
            <Skeleton className="h-5 w-16 rounded-md ml-2" />
          </div>

          {/* Pricing Section */}
          <div className="flex items-center gap-3 mb-6">
            <Skeleton className="h-5 w-16 rounded-md" />
            <Skeleton className="h-7 w-20 rounded-md" />
            <Skeleton className="h-6 w-16 rounded-md" />
          </div>

          {/* Brand & Share Actions */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-14 rounded-md" />
              <Skeleton className="h-4 w-24 rounded-md" />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="h-4 w-20 rounded-md" />
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="w-8 h-8 rounded-full" />
              ))}
            </div>
          </div>

          <hr className="border-gray-100 mb-6" />

          {/* Description */}
          <div className="flex flex-col gap-2 mb-8">
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-3/4 rounded-md" />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 mb-8">
            <Skeleton className="h-12 flex-1 rounded-full" />
            <Skeleton className="w-12 h-12 rounded-full shrink-0" />
          </div>

          <hr className="border-gray-100 mb-6" />

          {/* Meta Data: Category & Tags */}
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-2">
              <Skeleton className="h-4 w-20 rounded-md shrink-0" />
              <Skeleton className="h-4 w-32 rounded-md" />
            </div>
            <div className="flex items-start gap-2">
              <Skeleton className="h-4 w-12 rounded-md shrink-0" />
              <div className="flex flex-wrap gap-2">
                <Skeleton className="h-4 w-16 rounded-md" />
                <Skeleton className="h-4 w-20 rounded-md" />
                <Skeleton className="h-4 w-14 rounded-md" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickViewPanelSkeleton;
