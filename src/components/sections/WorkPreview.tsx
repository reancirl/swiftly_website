"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { CaseStudyCard } from "./CaseStudyCard";
import {
  caseStudies,
  getProjectCategory,
  type ProjectCategory,
} from "@/lib/content";
import { cn } from "@/lib/utils";

type FilterId = "featured" | ProjectCategory;

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "apps", label: "ERPs & Platforms" },
  { id: "commerce", label: "Storefronts" },
  { id: "web", label: "Web & Publishing" },
];

export function WorkPreview() {
  const [filter, setFilter] = useState<FilterId>("featured");
  const [expanded, setExpanded] = useState(false);

  if (caseStudies.length === 0) return null;

  const filtered =
    filter === "featured"
      ? caseStudies
      : caseStudies.filter((s) => getProjectCategory(s) === filter);

  const initialCount = filter === "featured" ? 7 : 6;
  const visible = expanded ? filtered : filtered.slice(0, initialCount);
  const hasMore = filtered.length > initialCount;

  return (
    <section
      id="projects"
      aria-labelledby="work-heading"
      className="scroll-mt-20 py-16 md:py-24 bg-white"
    >
      <Container size="xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
              Featured Client Projects
            </span>
            <h2
              id="work-heading"
              className="mt-4 font-display text-3xl md:text-4xl font-extrabold tracking-display text-ink leading-[1.1]"
            >
              Custom software delivered for client teams.
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              A selection of ERPs, retail and inventory systems, field-service
              platforms, training portals, and storefronts we have built with
              clients.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-deep hover:text-emerald-mid transition-colors self-start md:self-end"
          >
            Explore featured work
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Clean filter pills */}
        <div
          role="tablist"
          aria-label="Filter featured client projects"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {FILTERS.map((tab) => {
            const active = filter === tab.id;
            const count =
              tab.id === "featured"
                ? caseStudies.length
                : caseStudies.filter((s) => getProjectCategory(s) === tab.id)
                    .length;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(tab.id);
                  setExpanded(false);
                }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer",
                  active
                    ? "bg-emerald-deep text-white shadow-xs"
                    : "bg-surface-soft text-ink-muted border border-border-soft hover:border-emerald-mid/40 hover:text-emerald-deep",
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "font-mono text-[0.68rem]",
                    active ? "text-emerald-soft" : "text-ink-subtle",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <Button
              variant="outline"
              size="md"
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? "Show fewer projects" : "View more featured projects"}
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
