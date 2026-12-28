import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/sections/ProductCard";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { products } from "@/lib/content";
import { SITE } from "@/lib/utils";

const title = "Products";
const description =
  "Software products built under the Swiftly PH umbrella, including RentalOS, AutoOps, RetailCore, FlexPOS, Planora, DiscipleOS, and Swiftly School Systems.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/products" },
  openGraph: {
    url: `${SITE.url}/products`,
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
      name: "Products",
      item: `${SITE.url}/products`,
    },
  ],
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} id="products-breadcrumb" />

      {/* Header */}
      <section className="pt-14 md:pt-20 pb-10 md:pb-14 bg-white">
        <Container size="xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-base/35 bg-surface-soft px-3.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
            <Sparkles size={12} className="text-gold-base" aria-hidden="true" />
            Swiftly PH Products
          </span>
          <h1 className="mt-5 max-w-3xl font-display font-extrabold text-4xl md:text-6xl tracking-display text-ink leading-[1.05]">
            Software products built for{" "}
            <span className="text-emerald-deep">real operations.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-ink-muted">
            Beyond our custom software agency work, Swiftly PH builds and
            maintains its own suite of operational products. Each product has
            its own identity and is shaped around real industry workflows.
          </p>
        </Container>
      </section>

      {/* All 7 Products */}
      <section
        aria-labelledby="products-catalog-heading"
        className="pb-16 md:pb-24 bg-white"
      >
        <Container size="xl">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="label-eyebrow text-emerald-mid">Product Lineup</p>
              <h2
                id="products-catalog-heading"
                className="mt-2 font-display text-2xl md:text-3xl font-extrabold tracking-tightish text-ink"
              >
                Explore our software products
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-md">
              Request a guided demo for any platform, or visit Planora directly
              on its product site.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showClientLink
              />
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border-soft bg-surface-soft p-6">
            <div>
              <p className="font-display font-bold text-base text-ink">
                Looking for custom software instead?
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                We also partner with businesses directly as a software
                development agency.
              </p>
            </div>
            <Button
              href="/work"
              variant="outline"
              size="md"
              className="self-start sm:self-center shrink-0"
            >
              Featured client projects
              <ArrowRight size={15} />
            </Button>
          </div>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
