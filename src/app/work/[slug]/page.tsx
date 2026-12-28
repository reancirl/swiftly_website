import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowLeft, ExternalLink, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTABand } from "@/components/sections/CTABand";
import { caseStudies } from "@/lib/content";
import { cn, SITE } from "@/lib/utils";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return caseStudies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return {};
  const title = `${study.client}: ${study.title}`;
  const description = study.brief;
  return {
    title,
    description,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      url: `${SITE.url}/work/${study.slug}`,
      title,
      description,
      type: "article",
      publishedTime: study.publishedAt,
      images: study.cover
        ? [{ url: study.cover, width: 1600, height: 1000, alt: title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: study.cover ? [study.cover] : undefined,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) notFound();

  const idx = caseStudies.findIndex((s) => s.slug === slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const containedCover = study.coverFit === "contain";
  const lightCover = study.coverBackground === "light";
  const coverUrl = study.cover
    ? study.cover.startsWith("http")
      ? study.cover
      : `${SITE.url}${study.cover}`
    : undefined;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Client Projects",
        item: `${SITE.url}/work`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: study.client,
        item: `${SITE.url}/work/${study.slug}`,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.brief,
    datePublished: study.publishedAt,
    ...(coverUrl ? { image: coverUrl } : {}),
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/logo/swiftly-favicon.svg`,
      },
    },
    mainEntityOfPage: `${SITE.url}/work/${study.slug}`,
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} id="case-breadcrumb" />
      <JsonLd data={articleSchema} id="case-article" />

      <article className="bg-white">
        {/* Header */}
        <section className="pt-12 md:pt-18 pb-10 md:pb-12">
          <Container size="lg">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface-soft px-3.5 py-1.5 text-xs font-semibold text-ink-muted hover:border-emerald-mid/40 hover:text-emerald-deep transition-colors"
            >
              <ArrowLeft size={13} />
              Featured client projects
            </Link>

            <p className="mt-7 font-mono text-xs uppercase tracking-[0.14em] text-emerald-mid">
              {study.type}
            </p>
            <h1 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl tracking-display text-ink leading-[1.08] max-w-4xl">
              {study.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base md:text-lg text-ink-muted leading-relaxed">
              {study.brief}
            </p>
          </Container>
        </section>

        {/* Approved cover image only when available */}
        {study.cover && (
          <section className="pb-12 md:pb-16">
            <Container size="xl">
              <div
                className={cn(
                  "relative aspect-[16/10] rounded-3xl border border-border-soft overflow-hidden shadow-[0_24px_60px_-36px_rgba(16,25,21,0.18)]",
                  containedCover
                    ? lightCover
                      ? "bg-white"
                      : "bg-[#0B1410]"
                    : "bg-surface-soft",
                )}
              >
                <Image
                  src={study.cover}
                  alt={`${study.client}: ${study.title}`}
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className={
                    containedCover
                      ? "object-contain p-12 md:p-20"
                      : "object-cover"
                  }
                />
              </div>
            </Container>
          </section>
        )}

        {/* Body */}
        <section className="pb-14 md:pb-20">
          <Container size="lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-8 space-y-12">
                <div>
                  <h2 className="font-display font-bold text-2xl text-ink tracking-tightish">
                    The Business Problem
                  </h2>
                  <p className="mt-4 text-base md:text-lg leading-relaxed text-ink-muted">
                    {study.challenge}
                  </p>
                </div>

                <div>
                  <h2 className="font-display font-bold text-2xl text-ink tracking-tightish">
                    The Solution Delivered
                  </h2>
                  <ol className="mt-5 space-y-4 list-none">
                    {study.approach.map((step, i) => (
                      <li
                        key={i}
                        className="grid grid-cols-[auto_1fr] gap-4 rounded-2xl border border-border-soft bg-surface-soft/70 p-4 md:p-5"
                      >
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-soft font-mono text-xs font-semibold text-emerald-deep">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="text-sm md:text-base text-ink leading-relaxed">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h2 className="font-display font-bold text-2xl text-ink tracking-tightish">
                    The Outcome
                  </h2>
                  <p className="mt-4 text-base md:text-lg leading-relaxed text-ink-muted">
                    {study.outcomeBody}
                  </p>

                  <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {study.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-border-soft bg-surface-soft p-5"
                      >
                        <dt className="label-eyebrow text-ink-subtle">
                          {stat.label}
                        </dt>
                        <dd className="mt-2 font-display font-bold text-xl text-emerald-deep tracking-tightish">
                          {stat.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {study.testimonial && (
                  <figure className="rounded-2xl border border-emerald-deep/15 bg-emerald-soft/45 p-6 md:p-8">
                    <blockquote className="font-serif italic text-xl text-ink leading-snug">
                      “{study.testimonial.quote}”
                    </blockquote>
                    <figcaption className="mt-4 text-sm">
                      <span className="font-semibold text-emerald-deep">
                        {study.testimonial.author}
                      </span>
                      <span className="text-ink-muted">
                        , {study.testimonial.role}
                      </span>
                    </figcaption>
                  </figure>
                )}
              </div>

              <aside className="lg:col-span-4 lg:sticky lg:top-24 self-start space-y-5">
                <div className="rounded-2xl border border-border-soft bg-surface-soft p-6">
                  <h3 className="label-eyebrow text-ink-subtle">Client</h3>
                  <p className="mt-1.5 font-display font-bold text-lg text-ink">
                    {study.client}
                  </p>

                  <h3 className="mt-6 label-eyebrow text-ink-subtle">Focus</h3>
                  <p className="mt-1.5 text-sm text-ink-muted">{study.type}</p>

                  <h3 className="mt-6 label-eyebrow text-ink-subtle">
                    Capabilities
                  </h3>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {study.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-border-soft bg-white px-3 py-1 text-xs font-medium text-ink-muted"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>

                  {study.website && (
                    <Button
                      href={study.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                      className="mt-7 w-full"
                    >
                      Visit client site
                      <ExternalLink size={14} />
                    </Button>
                  )}
                </div>

                {study.relatedProductName && (
                  <div className="rounded-2xl border border-emerald-mid/25 bg-emerald-soft/50 p-6">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-emerald-deep">
                      <Sparkles size={12} className="text-gold-base" />
                      Related Swiftly Product
                    </span>
                    <p className="mt-2 font-display font-bold text-lg text-ink">
                      {study.relatedProductName}
                    </p>
                    <p className="mt-1.5 text-xs text-ink-muted leading-relaxed">
                      <span className="font-semibold text-ink">
                        {study.relatedProductName}
                      </span>{" "}
                      is part of the Swiftly PH product lineup for teams looking
                      for a ready foundation in this space.
                    </p>
                    <Link
                      href="/products"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-deep hover:text-emerald-mid"
                    >
                      Explore Swiftly products
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                )}
              </aside>
            </div>
          </Container>
        </section>

        {/* Next project */}
        {next && next.slug !== study.slug && (
          <section className="border-t border-border-soft py-12 md:py-16 bg-surface-soft/50">
            <Container size="lg">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <p className="label-eyebrow text-emerald-mid">
                    Next client project
                  </p>
                  <h2 className="mt-2 font-display font-bold text-2xl md:text-3xl text-ink tracking-tightish max-w-xl leading-snug">
                    {next.title}
                  </h2>
                </div>
                <Button
                  href={`/work/${next.slug}`}
                  variant="outline"
                  size="md"
                  className="self-start md:self-center shrink-0"
                >
                  View {next.client}
                  <ArrowRight size={14} />
                </Button>
              </div>
            </Container>
          </section>
        )}
      </article>

      <CTABand />
    </>
  );
}
