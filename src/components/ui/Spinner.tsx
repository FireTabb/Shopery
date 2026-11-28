import type { CSSProperties } from "react";

type SpinnerSize = "xs" | "sm" | "md" | "lg" | "xl";

interface SpinnerProps {
  size?: SpinnerSize | number;
  color?: string;
  thickness?: number;
  label?: string;
  className?: string;
  style?: CSSProperties;
  duration?: number;
}

const sizeMap: Record<SpinnerSize, number> = {
  xs: 16,
  sm: 24,
  md: 32,
  lg: 48,
  xl: 64,
};

export function Spinner({
  size = "md",
  color = "text-violet-500",
  thickness,
  label = "Loading...",
  className = "",
  style,
  duration = 700,
}: SpinnerProps) {
  const px = typeof size === "number" ? size : sizeMap[size];
  const stroke = thickness ?? Math.max(2, Math.round(px / 10));

  return (
    <div
      role="status"
      aria-label={label}
      className={`inline-flex items-center justify-center ${color} ${className}`}
      style={style}
    >
      <svg
        width={px}
        height={px}
        viewBox={`0 0 ${px} ${px}`}
        fill="none"
        className="animate-spin"
        style={{ animationDuration: `${duration}ms` }}
      >
        {/* حلقه پس‌زمینه کم‌رنگ */}
        <circle
          cx={px / 2}
          cy={px / 2}
          r={px / 2 - stroke / 2}
          stroke="currentColor"
          strokeWidth={stroke}
          strokeOpacity={0.15}
        />
        {/* قوس چرخان */}
        <circle
          cx={px / 2}
          cy={px / 2}
          r={px / 2 - stroke / 2}
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${Math.PI * (px - stroke) * 0.65} ${Math.PI * (px - stroke)}`}
        />
      </svg>

      <span className="sr-only">{label}</span>
    </div>
  );
}
