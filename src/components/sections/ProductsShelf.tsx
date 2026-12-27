import Link from "next/link";
import { ArrowUpRight, Sparkles, Plus } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { products } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ProductsShelf() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="scroll-mt-20 py-16 md:py-24 bg-surface-soft border-y border-border-soft"
    >
      <Container size="xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-base/35 bg-white px-3.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep shadow-2xs">
              <Sparkles
                size={12}
                className="text-gold-base"
                aria-hidden="true"
              />
              Products &amp; Tools
            </span>
            <h2
              id="products-heading"
              className="mt-4 font-display text-3xl md:text-4xl font-extrabold tracking-display text-ink leading-[1.08]"
            >
              Our own little{" "}
              <span className="text-emerald-deep">playground</span> of builds.
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              Alongside client projects, we love turning real bottlenecks into
              our own software products, internal tools, and learning cohorts.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-white px-3.5 py-1.5 font-mono text-xs text-ink-muted self-start md:self-end">
            <span className="h-2 w-2 rounded-full bg-emerald-bright" />
            More shipping soon
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((item) => {
            const Icon = item.icon;
            const isLive = item.status === "Live";
            return (
              <Link
                key={item.id}
                href={item.href}
                className="card-playful group flex flex-col rounded-3xl border-2 border-border-soft bg-white p-6 md:p-7 hover:border-emerald-mid/45"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-deep border border-emerald-mid/15 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon size={21} strokeWidth={2} />
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[0.68rem] font-medium",
                      isLive
                        ? "bg-emerald-soft text-emerald-deep"
                        : "bg-gold-light/55 text-gold-dark",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        isLive
                          ? "bg-emerald-mid animate-pulse"
                          : "bg-gold-base",
                      )}
                    />
                    {item.status}
                  </span>
                </div>

                <p className="mt-5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-subtle">
                  {item.kind}
                </p>
                <h3 className="mt-1 font-display text-xl font-extrabold tracking-tightish text-ink group-hover:text-emerald-deep transition-colors">
                  {item.name}
                </h3>
                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-auto pt-6 flex items-center justify-between gap-3 border-t border-border-soft/70">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-surface-soft px-2.5 py-0.5 text-[0.7rem] font-semibold text-ink-muted border border-border-soft/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-deep group-hover:text-emerald-mid">
                    {item.ctaLabel}
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Playful startup "more in the oven" bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-emerald-mid/25 bg-white/80 px-5 py-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="hidden sm:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-soft text-emerald-deep">
              <Plus size={16} />
            </span>
            <p className="text-sm text-ink-muted">
              <span className="font-display font-bold text-ink">
                More products &amp; tiny tools in the oven.
              </span>{" "}
              We drop new experiments here as soon as they&rsquo;re ready to
              play with.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 text-xs font-bold text-emerald-deep hover:text-emerald-mid underline underline-offset-4 decoration-emerald-mid/40"
          >
            Pitch us an idea →
          </Link>
        </div>
      </Container>
    </section>
  );
}
