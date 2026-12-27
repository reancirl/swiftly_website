"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ExternalLink, X, Sparkles } from "lucide-react";
import { caseStudies, type CaseStudy } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

// 8 curated highlights (16 total in track) — keeps GPU & image decoding snappy
const SHOWCASE_SLUGS = [
  "mikaro-erp-car-dealership",
  "buffalo-built-wyoming-design-build",
  "debtease-loan-management-platform",
  "jovadi-shopify-storefront",
  "connect-nigeria-marketplace-platform",
  "8drive-car-rental-erp",
  "elite-anywhere-terminal",
  "crateonscene-mvp",
];

const showcaseItems: CaseStudy[] = SHOWCASE_SLUGS.map((slug) =>
  caseStudies.find((s) => s.slug === slug),
).filter((s): s is CaseStudy => Boolean(s));

export function HeroShowcase() {
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  const track = [...showcaseItems, ...showcaseItems];

  return (
    <>
      <div className="marquee-wrap relative w-full overflow-hidden py-5 sm:py-7">
        {/* Soft white edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-white via-white/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-white via-white/80 to-transparent"
        />

        <div className="flex w-max items-center gap-4 sm:gap-5 px-4 animate-showcase">
          {track.map((study, idx) => {
            const containedCover = study.coverFit === "contain";
            const lightCover = study.coverBackground === "light";
            const isProduct = study.slug === "mikaro-erp-car-dealership";
            const staggerClass =
              idx % 2 === 1 ? "translate-y-2" : "-translate-y-1";

            return (
              <button
                key={`${study.slug}-${idx}`}
                type="button"
                onClick={() => setSelected(study)}
                aria-label={`Preview ${study.client} — ${study.title}`}
                className={cn(
                  "group relative flex w-[235px] sm:w-[265px] md:w-[285px] shrink-0 flex-col overflow-hidden rounded-[1.5rem] border-2 border-border-soft bg-white text-left shadow-sm transition-transform duration-200 ease-out hover:-translate-y-2 hover:border-emerald-mid/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-mid focus-visible:ring-offset-2 cursor-pointer",
                  staggerClass,
                )}
              >
                {/* Crisp white top header bar inside card */}
                <span className="flex w-full items-center justify-between gap-2 border-b border-border-soft/80 bg-white px-4 py-3">
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-2 w-2 shrink-0 rounded-full",
                        isProduct ? "bg-gold-base" : "bg-emerald-mid",
                      )}
                    />
                    <span className="truncate font-display text-sm font-extrabold tracking-tight text-ink group-hover:text-emerald-deep transition-colors">
                      {study.client}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 font-mono text-[0.62rem] font-medium",
                      isProduct
                        ? "bg-gold-light/55 text-gold-dark"
                        : "bg-emerald-soft text-emerald-deep",
                    )}
                  >
                    {isProduct ? "Product" : study.metric}
                  </span>
                </span>

                {/* Visual showcase body — no backdrop-blur for silky 60fps */}
                <span
                  className={cn(
                    "relative block w-full aspect-[4/3.6] overflow-hidden",
                    containedCover
                      ? lightCover
                        ? "bg-surface-soft"
                        : "bg-[#0B1410]"
                      : "bg-surface-soft",
                  )}
                >
                  <Image
                    src={study.cover}
                    alt={`${study.client} — ${study.title}`}
                    fill
                    quality={70}
                    loading={idx < 5 ? "eager" : "lazy"}
                    sizes="(max-width: 640px) 235px, 285px"
                    className={cn(
                      "transition-transform duration-300 ease-out group-hover:scale-[1.04]",
                      containedCover ? "object-contain p-7" : "object-cover",
                    )}
                  />
                  <span className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl bg-white/95 px-3 py-2 text-[0.72rem] font-semibold text-ink shadow-xs border border-border-soft/90">
                    <span className="truncate">{study.outcome}</span>
                    <ArrowRight
                      size={13}
                      className="shrink-0 text-emerald-deep transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick preview modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="showcase-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/50 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border-2 border-border-soft bg-white shadow-2xl fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-soft bg-white text-ink hover:border-emerald-mid/45 hover:text-emerald-deep transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>

            <div
              className={cn(
                "relative aspect-[16/9] w-full border-b border-border-soft overflow-hidden",
                selected.coverFit === "contain"
                  ? selected.coverBackground === "light"
                    ? "bg-surface-soft"
                    : "bg-[#0B1410]"
                  : "bg-surface-soft",
              )}
            >
              <Image
                src={selected.cover}
                alt={`${selected.client} — ${selected.title}`}
                fill
                quality={75}
                sizes="(max-width: 640px) 100vw, 576px"
                className={
                  selected.coverFit === "contain"
                    ? "object-contain p-10"
                    : "object-cover"
                }
              />
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-soft px-3 py-1 font-mono text-[0.68rem] font-medium text-emerald-deep">
                  <Sparkles size={11} className="text-gold-base" />
                  {selected.client}
                </span>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-subtle">
                  {selected.metric}
                </span>
              </div>

              <h3
                id="showcase-modal-title"
                className="mt-3 font-display text-2xl font-extrabold tracking-tightish text-ink leading-snug"
              >
                {selected.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted line-clamp-4">
                {selected.brief}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selected.stack.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-surface-soft border border-border-soft px-2.5 py-0.5 text-xs font-medium text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button
                  href={`/work/${selected.slug}`}
                  variant="primary"
                  size="md"
                  onClick={() => setSelected(null)}
                >
                  Read case study
                  <ArrowRight size={15} />
                </Button>
                {selected.website && (
                  <Button
                    href={selected.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="md"
                  >
                    Visit live site
                    <ExternalLink size={14} />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
