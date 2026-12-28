import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Code2,
  Globe,
  Users,
  Presentation,
  GraduationCap,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { services, type ServiceItem } from "@/lib/content";

const SERVICE_ICONS = {
  "ai-consultancy": Sparkles,
  "custom-software": Code2,
  "websites-ecommerce-seo": Globe,
  "forward-deployed-engineering": Users,
  "corporate-ai-training": Presentation,
} as const;

function ServiceIcon({ id }: { id: ServiceItem["id"] }) {
  const Icon =
    SERVICE_ICONS[id as keyof typeof SERVICE_ICONS] ?? Sparkles;
  return <Icon size={20} strokeWidth={2} />;
}

export function ServicesSection() {
  const [featured, ...rest] = services;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 py-16 md:py-24 bg-white"
    >
      <Container size="xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
              Services
            </span>
            <h2
              id="services-heading"
              className="mt-4 font-display text-3xl md:text-4xl font-extrabold tracking-display text-ink leading-[1.08]"
            >
              How we work with{" "}
              <span className="text-emerald-deep">growing teams.</span>
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              From pioneering AI consultancy in the region to custom platforms,
              embedded engineering, and hands-on team workshops.
            </p>
          </div>

          <Button
            href="/services"
            variant="outline"
            size="md"
            className="self-start md:self-end shrink-0"
          >
            Explore services
            <ArrowRight size={15} />
          </Button>
        </div>

        {/* Highlighted card: AI Consultancy (First in the Region) */}
        {featured && (
          <div className="mt-10 rounded-3xl border-2 border-emerald-mid/30 bg-[radial-gradient(ellipse_60%_75%_at_95%_10%,rgba(228,247,237,0.85),transparent_70%),#ffffff] p-6 sm:p-8 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-deep text-white">
                    <ServiceIcon id={featured.id} />
                  </span>
                  {featured.badge && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-base/40 bg-gold-light/45 px-3 py-1 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-gold-dark">
                      <Sparkles size={11} className="text-gold-base" />
                      {featured.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold tracking-tightish text-ink">
                  {featured.name}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                  {featured.summary}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-4 rounded-2xl border border-border-soft bg-white p-5">
                <ul className="space-y-2 text-sm text-ink">
                  {featured.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-mid"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Button href={featured.href} variant="primary" size="md">
                    {featured.ctaLabel}
                    <ArrowRight size={15} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Remaining 4 Services */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {rest.map((service) => (
            <article
              key={service.id}
              className="card-playful flex flex-col rounded-3xl border-2 border-border-soft bg-white p-6 hover:border-emerald-mid/45"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-deep border border-emerald-mid/15">
                <ServiceIcon id={service.id} />
              </span>

              <h3 className="mt-4 font-display text-xl font-extrabold tracking-tightish text-ink">
                {service.name}
              </h3>

              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                {service.summary}
              </p>

              <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-soft/70">
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-deep hover:text-emerald-mid transition-colors"
                >
                  {service.ctaLabel}
                  <ArrowRight size={13} />
                </Link>
                {service.secondaryHref && service.secondaryLabel && (
                  <Link
                    href={service.secondaryHref}
                    className="text-xs font-semibold text-ink-muted hover:text-emerald-deep underline underline-offset-4 decoration-border-soft hover:decoration-emerald-mid/50 transition-colors"
                  >
                    {service.secondaryLabel}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Swiftly Academy callout: Teaching AI in the modern world */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-5 rounded-3xl border-2 border-border-soft bg-surface-soft px-6 py-6 sm:px-8">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white border border-border-soft text-emerald-deep shadow-2xs">
              <GraduationCap size={22} />
            </span>
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-gold-dark">
                Swiftly Academy
              </p>
              <h3 className="mt-1 font-display text-lg sm:text-xl font-extrabold tracking-tightish text-ink">
                Teaching AI in the modern world.
              </h3>
              <p className="mt-1 text-sm text-ink-muted max-w-2xl leading-relaxed">
                Practical, builder-led cohorts helping individuals, students,
                and professionals learn how to build and work effectively with
                AI.
              </p>
            </div>
          </div>

          <Button
            href="/waitlist"
            variant="outline"
            size="md"
            className="self-start md:self-center shrink-0"
          >
            Join the Academy waitlist
            <ArrowRight size={15} />
          </Button>
        </div>
      </Container>
    </section>
  );
}
