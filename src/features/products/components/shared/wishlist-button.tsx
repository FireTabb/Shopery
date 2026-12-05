"use client";

import clsx from "clsx";

// Define the allowed sizes
type ButtonSize = "sm" | "md" | "lg" | "xl";

type WishlistButtonProps = {
  productId: string;
  isWishlisted?: boolean;
  size?: ButtonSize;
};

// Map sizes to Tailwind classes for the button and the icon
const sizeClasses: Record<ButtonSize, { button: string; icon: string }> = {
  sm: { button: "min-w-8 h-8", icon: "min-w-4 h-4" },
  md: { button: "min-w-10 h-10", icon: "min-w-5 h-5" }, // Default (matches your original)
  lg: { button: "min-w-12 h-12", icon: "min-w-6 h-6" },
  xl: { button: "min-w-14 h-14", icon: "min-w-7 h-7" },
};

function WishlistButton({ productId, isWishlisted = false, size = "md" }: WishlistButtonProps) {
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
        "group/wishlist rounded-full flex items-center justify-center border shadow-sm transition-all duration-200",
        sizeClasses[size].button, // Apply dynamic button size
        isWishlisted ? "bg-white border-gray-1 text-primary" : "bg-white border-gray-1 text-gray-8",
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
          "transition-all duration-200",
          sizeClasses[size].icon, // Apply dynamic icon size
          "group-hover/wishlist:scale-110",
          isWishlisted
            ? "fill-current stroke-0 group-hover/wishlist:fill-transparent group-hover/wishlist:stroke-2"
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

export default WishlistButton;
