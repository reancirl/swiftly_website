import { cn, SITE } from "@/lib/utils";
import { FishIcon } from "./FishIcon";

type VerseBlockProps = {
  variant?: "light" | "cream" | "emerald";
  size?: "sm" | "md" | "lg";
  className?: string;
  align?: "left" | "center";
};

export function VerseBlock({
  variant = "light",
  size = "md",
  className,
  align = "left",
}: VerseBlockProps) {
  const onEmerald = variant === "emerald";
  const sizeClass =
    size === "lg"
      ? "text-xl md:text-3xl leading-snug"
      : size === "sm"
        ? "text-[0.95rem] leading-relaxed"
        : "text-lg md:text-xl leading-relaxed";
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <figure
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto",
        alignClass,
        className,
      )}
    >
      <blockquote
        className={cn(
          "font-serif italic",
          sizeClass,
          onEmerald ? "text-white/95" : "text-ink-muted",
        )}
      >
        “{SITE.verse.text}”
      </blockquote>
      <figcaption
        className={cn(
          "mt-3 inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.14em]",
          onEmerald ? "text-gold-light" : "text-gold-dark",
        )}
      >
        <FishIcon
          size={16}
          color={onEmerald ? "auto" : "brand"}
          className="opacity-80"
        />
        <span>{SITE.verse.reference}</span>
      </figcaption>
    </figure>
  );
}
