import { useState, type CSSProperties } from "react";

type StarRatingProps = {
  maxRating?: number;
  size?: number;
  color?: string;
  defaultRating?: number;
  message?: string[];
  onSetRating?: (rate: number) => void;
  allowHalf?: boolean;
  value?: number;
};

type StarProps = {
  index: number;
  fill: number;
  onRate: (rating: number) => void;
  onHoverIn: (rating: number) => void;
  size: number;
  color: string;
  allowHalf: boolean;
};

function StarRating({
  maxRating = 5,
  allowHalf = false,
  size = 20,
  color = "#facc15",
  defaultRating = 0,
  value,
  message = [],
  onSetRating,
}: StarRatingProps) {
  const [finalRating, setFinalRating] = useState(defaultRating);
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const currentRating = hoverRating ?? value ?? finalRating;

  const containerStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "clamp(6px, 2vw, 20px)",
    width: "95%",
    minWidth: 0,
  };

  const starContainerStyle: CSSProperties = {
    display: "flex",
    flex: "1 1 0",
    minWidth: 0,
    maxWidth: maxRating * size + (maxRating - 1) * 2,
    gap: "2px",
  };

  const textStyle: CSSProperties = {
    fontSize: `clamp(12px, 2vw, ${size - 2}px)`,
    width: "5%",
    margin: 0,
    color,
    lineHeight: 1,
    flexShrink: 0,
    whiteSpace: "nowrap",
  };

  function handleSetFinalRating(rating: number) {
    if (value === undefined) {
      setFinalRating(rating);
    }

    onSetRating?.(rating);
  }

  return (
    <div style={containerStyle}>
      <div style={starContainerStyle} onMouseLeave={() => setHoverRating(null)}>
        {Array.from({ length: maxRating }, (_, i) => {
          const fill = Math.min(1, Math.max(0, currentRating - i));

          return (
            <Star
              key={i}
              allowHalf={allowHalf}
              index={i}
              fill={fill}
              onRate={handleSetFinalRating}
              onHoverIn={setHoverRating}
              size={size}
              color={color}
            />
          );
        })}
      </div>

      <p style={textStyle}>
        {message.length === maxRating && currentRating > 0
          ? message[currentRating - 1]
          : currentRating}
      </p>
    </div>
  );
}

function Star({ index, fill, allowHalf, onRate, onHoverIn, size, color }: StarProps) {
  const iconStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
  };

  const buttonStyle: CSSProperties = {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: "50%",
    padding: 0,
    border: "none",
    background: "transparent",
    cursor: "pointer",
    zIndex: 1,
  };

  return (
    <span
      style={{
        position: "relative",
        display: "block",
        flex: "1 1 0",
        minWidth: 0,
        maxWidth: size,
        aspectRatio: "1 / 1",
      }}
    >
      {/* Empty Star */}
      <svg
        style={iconStyle}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>

      {/* Filled Star */}
      <svg
        style={{
          ...iconStyle,
          clipPath: `inset(0 ${100 - fill * 100}% 0 0)`,
        }}
        viewBox="0 0 24 24"
        fill={color}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>

      {/* Clickable Areas */}
      {allowHalf ? (
        <>
          <button
            type="button"
            aria-label={`Rate ${index + 0.5}`}
            style={{ ...buttonStyle, left: 0 }}
            onClick={() => onRate(index + 0.5)}
            onMouseEnter={() => onHoverIn(index + 0.5)}
          />

          <button
            type="button"
            aria-label={`Rate ${index + 1}`}
            style={{ ...buttonStyle, right: 0 }}
            onClick={() => onRate(index + 1)}
            onMouseEnter={() => onHoverIn(index + 1)}
          />
        </>
      ) : (
        <button
          type="button"
          aria-label={`Rate ${index + 1}`}
          style={{ ...buttonStyle, left: 0, width: "100%" }}
          onClick={() => onRate(index + 1)}
          onMouseEnter={() => onHoverIn(index + 1)}
        />
      )}
    </span>
  );
}

export default StarRating;
