import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** The cursor from the banner. Without rotation it points up and slightly left. */
export function Cursor({
  color,
  rotate,
  className,
  style,
}: {
  color: string;
  rotate?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="-16 0 118 118"
      aria-hidden="true"
      className={cn("shrink-0 overflow-visible", className)}
      style={rotate === undefined ? style : { rotate: `${rotate}deg`, ...style }}
    >
      <path
        d="M11.7 6 80.4 84.3 37 80.4 6 110Z"
        fill={color}
        stroke="var(--ink)"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
