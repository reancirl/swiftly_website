import { useId } from "react";
import { cn } from "@/lib/utils";

type FishIconProps = {
  className?: string;
  variant?: "filled" | "outline";
  /** "brand" = emerald body + subtle gold eye, "auto" = gold, "current" = currentColor */
  color?: "brand" | "auto" | "current";
  size?: number;
  ariaLabel?: string;
};

export function FishIcon({
  className,
  variant = "filled",
  color = "brand",
  size = 24,
  ariaLabel,
}: FishIconProps) {
  const reactId = useId();
  const gradId = `fish-grad-${reactId.replace(/:/g, "")}`;

  if (color === "brand") {
    return (
      <svg
        width={size}
        height={Math.round(size * 0.62)}
        viewBox="-26 6 160 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role={ariaLabel ? "img" : "presentation"}
        aria-label={ariaLabel}
        aria-hidden={ariaLabel ? undefined : true}
        className={cn("shrink-0", className)}
      >
        <polygon points="0,40 80,10 80,70 0,40" fill="#006241" />
        <polygon points="80,10 130,40 80,70" fill="#059669" />
        <polygon points="0,40 -24,16 -10,40 -24,64" fill="#006241" />
        <polygon
          points="80,10 130,40 80,70"
          fill="none"
          stroke="#C9A227"
          strokeWidth="2"
          strokeOpacity="0.85"
        />
        <circle cx="104" cy="35" r="4.2" fill="#C9A227" />
      </svg>
    );
  }

  const useGradient = color === "auto";
  const stroke = useGradient ? `url(#${gradId})` : "currentColor";
  const fill =
    variant === "filled"
      ? useGradient
        ? `url(#${gradId})`
        : "currentColor"
      : "none";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      role={ariaLabel ? "img" : "presentation"}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      className={cn("shrink-0", className)}
    >
      {useGradient && (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C9A227" />
            <stop offset="50%" stopColor="#EAD384" />
            <stop offset="100%" stopColor="#A88318" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M6 32 L38 16 L38 25 L58 32 L38 39 L38 48 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={variant === "outline" ? 1.5 : 0}
        strokeLinejoin="round"
      />
    </svg>
  );
}
