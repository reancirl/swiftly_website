import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTABand } from "@/components/sections/CTABand";
import { getAllPosts, formatPostDate } from "@/lib/blog";
import { SITE } from "@/lib/utils";

const title = "Journal — notes from Swiftlyph";
const description =
  "Notes on building software, SEO, and shipping products from the Swiftlyph team. Plain language, written by the people doing the work.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    url: `${SITE.url}/blog`,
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
      name: "Journal",
      item: `${SITE.url}/blog`,
    },
  ],
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE.name} Journal`,
    url: `${SITE.url}/blog`,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      author: { "@type": "Person", name: p.author },
      url: `${SITE.url}/blog/${p.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} id="blog-breadcrumb" />
      <JsonLd data={blogSchema} id="blog-schema" />

      <section className="pt-14 md:pt-20 pb-10 bg-white">
        <Container size="xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
            Journal
          </span>
          <h1 className="mt-5 max-w-3xl font-display font-extrabold text-4xl md:text-6xl tracking-display text-ink leading-[1.05]">
            Notes from the{" "}
            <span className="text-emerald-deep">builders.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-ink-muted">
            Short, honest write-ups on building software, SEO foundations, and
            shipping products.
          </p>
        </Container>
      </section>

      <section className="pb-14 md:pb-20 bg-white">
        <Container size="xl">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-border-soft bg-white p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-mid/40 hover:shadow-[0_20px_44px_-28px_rgba(0,98,65,0.22)] focus:outline-none"
                >
                  <div className="flex items-center gap-3 font-mono text-xs text-ink-subtle">
                    <span className="text-emerald-mid">
                      {formatPostDate(post.date)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingMinutes} min read</span>
                  </div>

                  <h2 className="mt-4 font-display font-bold text-2xl tracking-tightish text-ink leading-snug group-hover:text-emerald-deep transition-colors">
                    {post.title}
                  </h2>

                  <p className="mt-3 text-sm md:text-base text-ink-muted leading-relaxed">
                    {post.description}
                  </p>

                  <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-soft/70">
                    <ul className="flex flex-wrap gap-1.5">
                      {post.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full bg-surface-soft border border-border-soft px-2.5 py-0.5 text-[0.7rem] font-medium text-ink-muted"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-deep group-hover:text-emerald-mid">
                      Read note
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
