import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Code2,
  Globe,
  Users,
  Presentation,
  GraduationCap,
  Check,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { services, type ServiceItem } from "@/lib/content";
import { SITE } from "@/lib/utils";

const title = "Services";
const description =
  "First AI consultancy in the region, custom software and internal platforms, websites and ecommerce, forward deployed engineering, and corporate AI training workshops.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    url: `${SITE.url}/services`,
    title: `${title} | ${SITE.name}`,
    description,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: `${SITE.url}/services`,
    },
  ],
};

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
  return <Icon size={21} strokeWidth={2} />;
}

export default function ServicesPage() {
  const [aiConsultancy, ...otherServices] = services;

  return (
    <>
      <JsonLd data={breadcrumbSchema} id="services-breadcrumb" />

      {/* Header */}
      <section className="pt-14 md:pt-20 pb-10 md:pb-14 bg-white">
        <Container size="xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-base/35 bg-surface-soft px-3.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
            <Sparkles size={12} className="text-gold-base" aria-hidden="true" />
            First AI Consultancy in the Region
          </span>
          <h1 className="mt-5 max-w-3xl font-display font-extrabold text-4xl md:text-6xl tracking-display text-ink leading-[1.05]">
            Services built for{" "}
            <span className="text-emerald-deep">real momentum.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-ink-muted">
            Whether you need hands-on AI consultancy, a custom operational
            platform, embedded engineers, or practical team training, you work
            directly with our builders from day one.
          </p>
        </Container>
      </section>

      {/* Spotlight: AI Consultancy */}
      {aiConsultancy && (
        <section
          aria-labelledby="ai-consultancy-heading"
          className="pb-12 md:pb-16 bg-white"
        >
          <Container size="xl">
            <div className="rounded-3xl border-2 border-emerald-mid/35 bg-[radial-gradient(ellipse_60%_80%_at_95%_10%,rgba(228,247,237,0.85),transparent_70%),#ffffff] p-7 sm:p-10 md:p-12 shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-deep text-white">
                      <ServiceIcon id={aiConsultancy.id} />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-base/40 bg-gold-light/45 px-3 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-gold-dark">
                      <Sparkles size={11} className="text-gold-base" />
                      {aiConsultancy.badge}
                    </span>
                  </div>

                  <h2
                    id="ai-consultancy-heading"
                    className="mt-5 font-display text-3xl md:text-4xl font-extrabold tracking-display text-ink"
                  >
                    {aiConsultancy.name}
                  </h2>
                  <p className="mt-4 text-base md:text-lg text-ink-muted leading-relaxed">
                    {aiConsultancy.summary}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <Button href={aiConsultancy.href} variant="primary" size="lg">
                      {aiConsultancy.ctaLabel}
                      <ArrowRight size={16} />
                    </Button>
                    <Button href="/work" variant="outline" size="lg">
                      See featured client work
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-border-soft bg-white p-6">
                  <p className="label-eyebrow text-emerald-mid">
                    What we help with
                  </p>
                  <ul className="mt-4 space-y-3">
                    {aiConsultancy.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-ink leading-relaxed"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-soft text-emerald-deep">
                          <Check size={12} strokeWidth={2.5} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Other 4 Services */}
      <section
        aria-labelledby="more-services-heading"
        className="py-12 md:py-16 bg-surface-soft border-y border-border-soft"
      >
        <Container size="xl">
          <div className="max-w-2xl mb-10">
            <p className="label-eyebrow text-emerald-mid">Core Capabilities</p>
            <h2
              id="more-services-heading"
              className="mt-2 font-display text-2xl md:text-3xl font-extrabold tracking-tightish text-ink"
            >
              Engineering, web, and team training
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherServices.map((service) => (
              <article
                key={service.id}
                className="card-playful flex flex-col rounded-3xl border-2 border-border-soft bg-white p-6 sm:p-8 hover:border-emerald-mid/45"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-deep border border-emerald-mid/15">
                  <ServiceIcon id={service.id} />
                </span>

                <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tightish text-ink">
                  {service.name}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                  {service.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-border-soft/70 pt-5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-mid"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3">
                  <Button href={service.href} variant="outline" size="sm">
                    {service.ctaLabel}
                    <ArrowRight size={14} />
                  </Button>

                  {service.secondaryHref && service.secondaryLabel && (
                    <Link
                      href={service.secondaryHref}
                      className="text-xs font-bold text-emerald-deep hover:text-emerald-mid underline underline-offset-4 decoration-emerald-mid/40"
                    >
                      {service.secondaryLabel}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Swiftly Academy section: Teaching AI in the modern world */}
      <section
        aria-labelledby="academy-heading"
        className="pt-14 md:pt-20 pb-4 bg-white"
      >
        <Container size="xl">
          <div className="rounded-3xl border-2 border-border-soft bg-surface-soft p-7 sm:p-10 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold-base/35 bg-white px-3.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-gold-dark">
                  <GraduationCap size={13} className="text-gold-base" />
                  Swiftly Academy
                </span>
                <h2
                  id="academy-heading"
                  className="mt-4 font-display text-3xl md:text-4xl font-extrabold tracking-display text-ink leading-[1.08]"
                >
                  Teaching AI in the{" "}
                  <span className="text-emerald-deep">modern world.</span>
                </h2>
                <p className="mt-3 text-base text-ink-muted leading-relaxed max-w-2xl">
                  Alongside our corporate workshops, Swiftly Academy is our
                  hands-on learning program built to equip builders, students,
                  freelancers, and business professionals with real AI skills
                  they can put to work right away.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Button href="/waitlist" variant="primary" size="lg">
                  Join the waitlist
                  <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
