import { cn } from "@/lib/utils";
import { FishIcon } from "./FishIcon";

type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
  /** Icon width in pixels */
  size?: number;
  priority?: boolean;
};

/**
 * Clean, startup-friendly Swiftlyph lockup:
 * Origami fish (emerald + subtle gold glint) + crisp Plus Jakarta Sans wordmark.
 */
export function Logo({
  variant = "light",
  className,
  size = 36,
}: LogoProps) {
  const onDark = variant === "dark";
  const textSize =
    size >= 44 ? "text-2xl" : size <= 28 ? "text-lg" : "text-[1.35rem]";

  return (
    <span
      className={cn(
        "group/logo inline-flex items-center gap-2.5 select-none",
        className,
      )}
    >
      <span className="inline-flex transition-transform duration-300 ease-out group-hover/logo:translate-x-0.5 group-hover/logo:-rotate-3">
        {onDark ? (
          <svg
            width={size}
            height={Math.round(size * 0.62)}
            viewBox="-26 6 160 68"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <polygon points="0,40 80,10 80,70 0,40" fill="#FFFFFF" opacity="0.92" />
            <polygon points="80,10 130,40 80,70" fill="#D1FAE5" />
            <polygon points="0,40 -24,16 -10,40 -24,64" fill="#FFFFFF" opacity="0.9" />
            <circle cx="104" cy="35" r="4.2" fill="#E5C865" />
          </svg>
        ) : (
          <FishIcon color="brand" size={size} />
        )}
      </span>
      <span
        className={cn(
          "font-display font-extrabold tracking-[-0.04em] leading-none",
          textSize,
          onDark ? "text-white" : "text-ink",
        )}
      >
        swiftly
        <span className={onDark ? "text-emerald-bright" : "text-emerald-mid"}>
          ph
        </span>
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-gold-base align-baseline"
        />
      </span>
    </span>
  );
}
