"use client";

import clsx from "clsx";
import { useProductQuickView } from "@/src/features/products/components/product-quick-view/quick-view-contex/use-product-quick-view";
import { useQueryClient } from "@tanstack/react-query";
import { productQueryOptions } from "../../queries/product-queries";

type QuickViewButtonProps = {
  productId: string;
};

function QuickViewButton({ productId }: QuickViewButtonProps) {
  const { openQuickView } = useProductQuickView();
  const queryClient = useQueryClient();

  const handlePrefetch = () => {
    queryClient.query(productQueryOptions(productId)).catch(() => {});
  };

  return (
    <button
      onMouseEnter={handlePrefetch}
      onFocus={handlePrefetch}
      onClick={() => openQuickView(productId)}
      className={clsx(
        "w-10 h-10 rounded-full flex items-center justify-center",
        "bg-white text-gray-8 border border-gray-1 shadow-sm",
        "hover:bg-primary hover:text-white hover:border-primary",
        "transition-all duration-200 group",
      )}
      aria-label="Quick View"
    >
      {/* Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="w-5 h-5 transition-transform duration-200 group-hover:scale-110"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    </button>
  );
}

export default QuickViewButton;
