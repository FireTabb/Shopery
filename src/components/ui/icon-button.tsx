import React from "react";
import clsx from "clsx";

type ButtonSize = "small" | "medium" | "large";

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size?: ButtonSize;
  icon?: React.ReactNode; // پراپ اختیاری برای آیکون (اگر پاس داده نشود، از فلش پیش‌فرض استفاده می‌کند)
}

export function IconButton({
  children,
  className,
  size = "medium",
  icon,
  ...rest
}: IconButtonProps) {
  

  const baseStyles = clsx(
    "group inline-flex items-center justify-center gap-[12px] rounded-full transition-colors duration-200",
    "px-[40px] py-[16px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
    "bg-primary text-white"
  );

  const sizes = {
    small: "bts",
    medium: "bss",
    large: "bms",
  };

  return (
    <button {...rest} className={clsx(baseStyles, sizes[size], className)}>
      <span>{children}</span>
      
      <span className="transition-transform duration-300 group-hover:translate-x-1">
        {icon ? (
          icon
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        )}
      </span>
    </button>
  );
}