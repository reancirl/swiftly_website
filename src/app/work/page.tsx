import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { caseStudies } from "@/lib/content";
import { SITE } from "@/lib/utils";

const title = "Featured Client Projects";
const description =
  "Selected custom software systems delivered by Swiftlyph, including car rental and dealership ERPs, multi-branch retail systems, loan management, training platforms, field-service apps, and storefronts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    url: `${SITE.url}/work`,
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
      name: "Featured Client Projects",
      item: `${SITE.url}/work`,
    },
  ],
};

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} id="work-breadcrumb" />

      <section className="pt-14 md:pt-20 pb-10 md:pb-12 bg-white">
        <Container size="xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
                Featured Client Projects
              </span>
              <h1 className="mt-5 max-w-3xl font-display font-extrabold text-4xl md:text-6xl tracking-display text-ink leading-[1.05]">
                Custom software built for{" "}
                <span className="text-emerald-deep">real businesses.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-ink-muted">
                A featured look at the ERPs, multi-branch retail platforms,
                field-service systems, lending applications, training portals,
                and storefronts we have delivered for clients.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-deep hover:text-emerald-mid transition-colors self-start md:self-end shrink-0"
            >
              Looking for our own products?
              <ArrowRight size={15} />
            </Link>
          </div>
        </Container>
      </section>

      <section className="pb-12 md:pb-20 bg-white">
        <Container size="xl">
          <WorkGallery studies={caseStudies} />
        </Container>
      </section>

      <CTABand />
    </>
  );
}
