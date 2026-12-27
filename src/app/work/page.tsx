import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { caseStudies } from "@/lib/content";
import { SITE } from "@/lib/utils";

const title = "Projects";
const description =
  "Projects and companies we've built with — ERPs, lending platforms, internal tools, marketplaces, and storefronts across Australia, the Philippines, the US, and beyond.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    url: `${SITE.url}/work`,
    title: `${title} — ${SITE.name}`,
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
      name: "Projects",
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
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
            Projects · {caseStudies.length} shipped
          </span>
          <h1 className="mt-5 max-w-3xl font-display font-extrabold text-4xl md:text-6xl tracking-display text-ink leading-[1.05]">
            Software that runs{" "}
            <span className="text-emerald-deep">real businesses.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-ink-muted">
            Marketplaces, ERPs, lending platforms, internal tools, and online
            stores — built with teams across Australia, the Philippines, the US,
            and beyond.
          </p>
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
