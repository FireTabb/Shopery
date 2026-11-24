import React from "react";
import clsx from "clsx";

export type ButtonSize = "small" | "medium" | "large";
export type ButtonVariant = "fill" | "border" | "ghost";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size?: ButtonSize;
  variant?: ButtonVariant;
}

export function Button({
  children,
  className,
  size = "medium",
  variant = "fill",
  ...rest
}: ButtonProps) {
  const baseStyles = clsx(
    "inline-flex items-center justify-center rounded-full transition-colors duration-200",
    "px-[40px] py-[16px]",
    "disabled:opacity-50 disabled:cursor-not-allowed",
  );

  const sizes = {
    small: "bts",
    medium: "bss",
    large: "bms",
  };

  const variants = {
    fill: "bg-primary text-white hover:bg-hard-primary",
    border: "bg-transparent border-2 border-primary text-primary hover:border-hard-primary hover:text-hard-primary",
    ghost: "bg-green-gray-05 text-hard-primary hover:bg-green-gray-2  hover:text-hard-primary-2",
  };

  const combinedClassName = clsx(baseStyles, sizes[size], variants[variant], className);

  return (
    <button {...rest} className={combinedClassName}>
      {children}
    </button>
  );
}
