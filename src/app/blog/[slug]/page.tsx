import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Container } from "@/components/layout/Container";
import { VerseBlock } from "@/components/brand/VerseBlock";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTABand } from "@/components/sections/CTABand";
import { mdxComponents } from "@/components/blog/MdxComponents";
import {
  getAllSlugs,
  getPostBySlug,
  formatPostDate,
  extractHeadings,
} from "@/lib/blog";
import { SITE } from "@/lib/utils";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      url: `${SITE.url}/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: post.ogImage
        ? [{ url: post.ogImage, width: 1600, height: 1000, alt: post.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: post.ogImage ? [post.ogImage] : undefined,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);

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
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${SITE.url}/blog/${post.slug}`,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/logo/swiftly-favicon.svg`,
      },
    },
    image: post.ogImage ? `${SITE.url}${post.ogImage}` : undefined,
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} id="post-breadcrumb" />
      <JsonLd data={articleSchema} id="post-article" />

      <article className="bg-white">
        <section className="pt-12 md:pt-18 pb-10">
          <Container size="lg">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface-soft px-3.5 py-1.5 text-xs font-semibold text-ink-muted hover:border-emerald-mid/40 hover:text-emerald-deep transition-colors"
            >
              <ArrowLeft size={13} />
              All notes
            </Link>

            <p className="mt-7 font-mono text-xs uppercase tracking-[0.14em] text-emerald-mid">
              {formatPostDate(post.date)} · {post.readingMinutes} min read
            </p>
            <h1 className="mt-4 max-w-4xl font-display font-extrabold text-3xl sm:text-5xl tracking-display text-ink leading-[1.08]">
              {post.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base md:text-lg text-ink-muted leading-relaxed">
              {post.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm pb-8 border-b border-border-soft">
              <span className="font-semibold text-ink">{post.author}</span>
              <ul className="flex flex-wrap gap-1.5">
                {post.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full bg-surface-soft border border-border-soft px-2.5 py-0.5 text-xs font-medium text-ink-muted"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        <section className="pb-16 md:pb-24">
          <Container size="lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-8">
                <div className="prose-swiftly">
                  <MDXRemote
                    source={post.content}
                    components={mdxComponents}
                  />
                </div>

                <div className="mt-14 pt-8 border-t border-border-soft">
                  <VerseBlock size="sm" />
                </div>
              </div>

              {headings.length > 0 && (
                <aside className="lg:col-span-4 lg:sticky lg:top-24 self-start">
                  <div className="rounded-2xl border border-border-soft bg-surface-soft p-5">
                    <p className="label-eyebrow text-emerald-deep">
                      In this note
                    </p>
                    <ol className="mt-4 space-y-2.5 border-l-2 border-emerald-soft pl-4">
                      {headings.map((h) => (
                        <li
                          key={h.id}
                          className={
                            h.level === 3
                              ? "pl-3 text-xs text-ink-muted"
                              : "text-sm font-medium text-ink"
                          }
                        >
                          <a
                            href={`#${h.id}`}
                            className="hover:text-emerald-deep transition-colors"
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                </aside>
              )}
            </div>
          </Container>
        </section>
      </article>

      <CTABand />
    </>
  );
}
