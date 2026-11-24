"use client";

import clsx from "clsx";

type WishlistButtonProps = {
  productId: string;
  isWishlisted?: boolean;
};

export function WishlistButton({ productId, isWishlisted = false }: WishlistButtonProps) {
  const handleClick = () => {
    console.log(
      isWishlisted ? `Removing ${productId} from wishlist` : `Adding ${productId} to wishlist`,
    );
  };

  return (
    <button
      onClick={handleClick}
      aria-pressed={isWishlisted}
      className={clsx(
        "w-10 h-10 rounded-full flex items-center justify-center border shadow-sm transition-all duration-200 group",

        // Base State
        isWishlisted ? "bg-white border-gray-1 text-primary" : "bg-white border-gray-1 text-gray-8",

        // Hover State (always overrides base state)
        "hover:bg-primary hover:text-white hover:border-primary",
      )}
      aria-label={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        className={clsx(
          "w-5 h-5 transition-all duration-200 group-hover:scale-110",

          // SVG Logic: Solid when wishlisted, but turns into an outline on hover
          isWishlisted
            ? "fill-current stroke-0 group-hover:fill-transparent group-hover:stroke-2"
            : "fill-transparent stroke-2",
        )}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
    </button>
  );
}
