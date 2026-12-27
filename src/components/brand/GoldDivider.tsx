import { cn } from "@/lib/utils";

type GoldDividerProps = {
  className?: string;
  width?: "full" | "short" | "medium";
  align?: "left" | "center";
};

export function GoldDivider({
  className,
  width = "short",
  align = "left",
}: GoldDividerProps) {
  const widthClass =
    width === "full" ? "w-full" : width === "medium" ? "w-20" : "w-10";
  const alignClass = align === "center" ? "mx-auto" : "";
  return (
    <span
      role="presentation"
      aria-hidden="true"
      className={cn(
        "block h-[2px] rounded-full bg-gradient-to-r from-emerald-mid via-emerald-bright/60 to-gold-base/70",
        widthClass,
        alignClass,
        className,
      )}
    />
  );
}
