import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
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
            alt={`${study.client} — ${study.title}`}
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

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <h3 className="font-display text-lg font-bold tracking-tightish text-ink leading-snug group-hover:text-emerald-deep transition-colors">
            {study.title}
          </h3>

          <p className="mt-2 text-sm text-ink-muted line-clamp-2 leading-relaxed">
            {study.outcome}
          </p>

          <div className="mt-auto pt-5 flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {study.stack.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-surface-soft px-2.5 py-0.5 text-[0.7rem] font-semibold text-ink-muted border border-border-soft/80"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-soft text-emerald-deep transition-all duration-200 group-hover:bg-emerald-deep group-hover:text-white group-hover:rotate-12">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
