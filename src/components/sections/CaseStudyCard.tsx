import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Layers } from "lucide-react";
import type { CaseStudy } from "@/lib/content";
import { cn } from "@/lib/utils";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const containedCover = study.coverFit === "contain";
  const lightCover = study.coverBackground === "light";

  return (
    <Link
      href={`/work/${study.slug}`}
      className="group block h-full focus:outline-none"
    >
      <article className="card-playful flex h-full flex-col overflow-hidden rounded-3xl border-2 border-border-soft bg-white hover:border-emerald-mid/45 group-focus-visible:ring-2 group-focus-visible:ring-emerald-mid/50 group-focus-visible:ring-offset-2">
        {study.cover ? (
          <div
            className={cn(
              "relative aspect-[16/10] overflow-hidden border-b border-border-soft/80",
              containedCover
                ? lightCover
                  ? "bg-white"
                  : "bg-[#0B1410]"
                : "bg-surface-soft",
            )}
          >
            <Image
              src={study.cover}
              alt={`${study.client}: ${study.title}`}
              fill
              quality={70}
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className={cn(
                "transition-transform duration-300 ease-out group-hover:scale-[1.04]",
                containedCover ? "object-contain p-8 md:p-10" : "object-cover",
              )}
            />
            <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-ink shadow-xs border border-border-soft/80">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-emerald-mid"
              />
              {study.client}
            </div>
            <span className="absolute right-3.5 bottom-3.5 rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-[0.65rem] font-medium text-emerald-deep border border-border-soft/80">
              {study.metric}
            </span>
          </div>
        ) : (
          /* Neutral visual header when no approved screenshot exists */
          <div className="relative flex flex-col justify-between aspect-[16/10] overflow-hidden border-b border-border-soft/80 bg-[radial-gradient(ellipse_70%_70%_at_90%_15%,rgba(228,247,237,0.8),transparent_70%),#f6faf7] p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-ink border border-border-soft">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-emerald-mid"
                />
                {study.client}
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white border border-border-soft text-emerald-deep">
                <Layers size={15} />
              </span>
            </div>
            <div>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-emerald-mid">
                Client Engagement
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-ink">
                {study.client}
              </p>
              <span className="mt-2 inline-flex rounded-full bg-white px-2.5 py-0.5 font-mono text-[0.65rem] font-medium text-emerald-deep border border-border-soft">
                {study.metric}
              </span>
            </div>
          </div>
        )}

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <h3 className="font-display text-lg font-bold tracking-tightish text-ink leading-snug group-hover:text-emerald-deep transition-colors">
            {study.title}
          </h3>

          <dl className="mt-3.5 space-y-2.5 text-sm leading-relaxed">
            <div>
              <dt className="font-mono text-[0.64rem] uppercase tracking-[0.13em] text-ink-subtle">
                Problem
              </dt>
              <dd className="mt-0.5 text-ink-muted line-clamp-2">
                {study.problem}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.64rem] uppercase tracking-[0.13em] text-emerald-mid">
                Solution
              </dt>
              <dd className="mt-0.5 text-ink line-clamp-2">
                {study.solution}
              </dd>
            </div>
          </dl>

          <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-border-soft/60">
            <span className="text-xs font-semibold text-emerald-deep">
              Read case study
            </span>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-soft text-emerald-deep transition-all duration-200 group-hover:bg-emerald-deep group-hover:text-white group-hover:rotate-12">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
