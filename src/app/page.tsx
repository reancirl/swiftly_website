import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { CompaniesStrip } from "@/components/sections/CompaniesStrip";
import { WorkPreview } from "@/components/sections/WorkPreview";
import { ProductsShelf } from "@/components/sections/ProductsShelf";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    url: SITE.url,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
};

const homeBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeBreadcrumb} id="home-breadcrumb" />

      <Hero />
      <CompaniesStrip />
      <WorkPreview />
      <ProductsShelf />
      <CTABand />
    </>
  );
}
