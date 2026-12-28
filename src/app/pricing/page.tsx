import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Sparkles,
  Code2,
  Globe,
  Users,
  Presentation,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { ProductLogo } from "@/components/brand/ProductLogo";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  productPricing,
  servicePricing,
  type PricingEntry,
} from "@/lib/inquiry-forms";
import { SITE } from "@/lib/utils";

const title = "Pricing";
const description =
  "Transparent base pricing for Swiftly PH software products and agency services. Request a demo or book a consultation for custom deployments and tailored scope.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
  openGraph: {
    url: `${SITE.url}/pricing`,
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
      name: "Pricing",
      item: `${SITE.url}/pricing`,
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

function ServiceRowIcon({ id }: { id: string }) {
  const Icon =
    SERVICE_ICONS[id as keyof typeof SERVICE_ICONS] ?? Sparkles;
  return (
    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-soft text-emerald-deep border border-emerald-mid/15">
      <Icon size={18} strokeWidth={2} />
    </span>
  );
}

function PricingTable({
  headingId,
  eyebrow,
  heading,
  subheading,
  entries,
  type,
}: {
  headingId: string;
  eyebrow: string;
  heading: string;
  subheading: string;
  entries: PricingEntry[];
  type: "product" | "service";
}) {
  return (
    <section aria-labelledby={headingId} className="pb-14 md:pb-20 bg-white">
      <Container size="xl">
        <div className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="label-eyebrow text-emerald-mid">{eyebrow}</p>
            <h2
              id={headingId}
              className="mt-2 font-display text-2xl md:text-3xl font-extrabold tracking-tightish text-ink"
            >
              {heading}
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md">{subheading}</p>
        </div>

        {/* Clean responsive pricing table (no "what's included" column) */}
        <div className="overflow-hidden rounded-3xl border-2 border-border-soft bg-white shadow-xs">
          {/* Desktop header */}
          <div className="hidden md:grid md:grid-cols-12 gap-4 border-b border-border-soft bg-surface-soft px-6 py-3.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-subtle">
            <div className="col-span-5">
              {type === "product" ? "Product" : "Service"}
            </div>
            <div className="col-span-3">Base Price</div>
            <div className="col-span-4 text-right">Next Step</div>
          </div>

          <ul className="divide-y divide-border-soft">
            {entries.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:items-center px-5 py-5 sm:px-6 transition-colors hover:bg-surface-soft/50"
              >
                {/* Name + Logo / Icon */}
                <div className="md:col-span-5 flex items-center gap-3.5 min-w-0">
                  {type === "product" ? (
                    <ProductLogo productId={item.id} size={40} />
                  ) : (
                    <ServiceRowIcon id={item.id} />
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-base sm:text-lg font-extrabold tracking-tight text-ink">
                        {item.name}
                      </h3>
                      {item.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-gold-base/40 bg-gold-light/45 px-2.5 py-0.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-gold-dark">
                          <Sparkles size={10} className="text-gold-base" />
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {item.category}
                    </p>
                  </div>
                </div>

                {/* Base Price */}
                <div className="md:col-span-3 flex items-baseline justify-between md:block border-t border-border-soft/60 pt-3 md:border-0 md:pt-0">
                  <span className="md:hidden font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-subtle">
                    Base price
                  </span>
                  <div>
                    <p className="font-display text-xl font-extrabold tracking-tight text-emerald-deep">
                      {item.basePrice}
                    </p>
                    {item.priceNote && (
                      <p className="text-xs text-ink-subtle">
                        {item.priceNote}
                      </p>
                    )}
                  </div>
                </div>

                {/* Action CTA */}
                <div className="md:col-span-4 flex flex-wrap items-center gap-2.5 md:justify-end">
                  {item.externalUrl && item.externalLabel && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-white px-4 py-2 text-xs font-semibold text-ink-muted hover:border-emerald-mid/45 hover:text-emerald-deep transition-colors"
                    >
                      {item.externalLabel}
                      <ExternalLink size={12} />
                    </a>
                  )}
                  <Button
                    href={item.href}
                    variant={type === "product" ? "outline" : "primary"}
                    size="sm"
                  >
                    {item.ctaLabel}
                    <ArrowRight size={13} />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} id="pricing-breadcrumb" />

      {/* Header */}
      <section className="pt-14 md:pt-20 pb-10 md:pb-14 bg-white">
        <Container size="xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-base/35 bg-surface-soft px-3.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
            <Sparkles size={12} className="text-gold-base" aria-hidden="true" />
            Base Pricing
          </span>
          <h1 className="mt-5 max-w-3xl font-display font-extrabold text-4xl md:text-6xl tracking-display text-ink leading-[1.05]">
            Simple base pricing,{" "}
            <span className="text-emerald-deep">tailored to your scale.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-ink-muted">
            Every product and service starts from a clear base price. For custom
            setups, multi-branch deployments, or full project scoping, request a
            demo or book a consultation using the dedicated form for that
            offering.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <a
              href="#products-pricing"
              className="rounded-full bg-emerald-soft px-4 py-2 text-emerald-deep hover:bg-emerald-mid/15 transition-colors"
            >
              Products ({productPricing.length})
            </a>
            <a
              href="#services-pricing"
              className="rounded-full bg-surface-soft border border-border-soft px-4 py-2 text-ink-muted hover:border-emerald-mid/40 hover:text-emerald-deep transition-colors"
            >
              Services ({servicePricing.length})
            </a>
            <Link
              href="/contact"
              className="rounded-full bg-surface-soft border border-border-soft px-4 py-2 text-ink-muted hover:border-emerald-mid/40 hover:text-emerald-deep transition-colors"
            >
              General inquiry
            </Link>
          </div>
        </Container>
      </section>

      <div id="products-pricing" className="scroll-mt-24">
        <PricingTable
          headingId="products-pricing-heading"
          eyebrow="Swiftly PH Products"
          heading="Software Products"
          subheading="Base pricing in Philippine Peso (PHP). Request a demo to walk through your setup."
          entries={productPricing}
          type="product"
        />
      </div>

      <div id="services-pricing" className="scroll-mt-24">
        <PricingTable
          headingId="services-pricing-heading"
          eyebrow="Agency & Advisory"
          heading="Services"
          subheading="Base pricing in Philippine Peso (PHP). Book a consultation for tailored project scope."
          entries={servicePricing}
          type="service"
        />
      </div>

      <CTABand />
    </>
  );
}
