"use client";

import { useState } from "react";
import { CaseStudyCard } from "@/components/sections/CaseStudyCard";
import {
  getProjectCategory,
  type CaseStudy,
  type ProjectCategory,
} from "@/lib/content";
import { cn } from "@/lib/utils";

type CategoryFilter = "featured" | ProjectCategory;

const filters: { id: CategoryFilter; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "apps", label: "ERPs & Platforms" },
  { id: "commerce", label: "Storefronts" },
  { id: "web", label: "Web & Publishing" },
];

export function WorkGallery({ studies }: { studies: CaseStudy[] }) {
  const [active, setActive] = useState<CategoryFilter>("featured");
  const visible =
    active === "featured"
      ? studies
      : studies.filter((study) => getProjectCategory(study) === active);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter featured client projects"
        className="mb-10 flex flex-wrap items-center gap-2"
      >
        {filters.map((filter) => {
          const selected = active === filter.id;
          const count =
            filter.id === "featured"
              ? studies.length
              : studies.filter((s) => getProjectCategory(s) === filter.id)
                  .length;

          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(filter.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer",
                selected
                  ? "bg-emerald-deep text-white shadow-xs"
                  : "bg-surface-soft text-ink-muted border border-border-soft hover:border-emerald-mid/40 hover:text-emerald-deep",
              )}
            >
              <span>{filter.label}</span>
              <span
                className={cn(
                  "font-mono text-[0.68rem]",
                  selected ? "text-emerald-soft" : "text-ink-subtle",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>
      </div>
    </div>
  );
}
