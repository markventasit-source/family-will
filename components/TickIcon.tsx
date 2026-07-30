import type { CSSProperties } from "react";

type TickIconProps = {
  className?: string;
  style?: CSSProperties;
};

export function TickIcon({ className = "tick", style }: TickIconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M4 10.5l4 4 8-9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
