import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/brand/Logo";
import { FishIcon } from "@/components/brand/FishIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { WaitlistForm } from "./WaitlistForm";
import { SITE } from "@/lib/utils";

const title = "Swiftly Academy | Teaching AI in the modern world";
const description =
  "Swiftly Academy is teaching AI in the modern world through hands-on cohorts across software development, design, video, SEO, automation, and more. Join the waitlist to help shape the first cohorts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/waitlist" },
  openGraph: {
    url: `${SITE.url}/waitlist`,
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
      name: "Waitlist",
      item: `${SITE.url}/waitlist`,
    },
  ],
};

const assurances = ["Free to join", "No spam, ever", "Shape the first cohort"];

export default function WaitlistPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} id="waitlist-breadcrumb" />

      <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-white text-ink">
        {/* Soft radial green glow for fast GPU rendering */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_40%_at_50%_0%,rgba(228,247,237,0.85),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute bottom-10 right-12 opacity-15"
        >
          <FishIcon color="brand" size={160} />
        </div>

        {/* Minimal brand bar (global nav is hidden on this route) */}
        <header className="relative z-10">
          <Container size="xl" className="flex items-center justify-between py-6">
            <Link
              href="/"
              aria-label="Swiftlyph home"
              className="inline-flex items-center"
            >
              <Logo variant="light" size={32} priority />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-muted transition-colors hover:border-emerald-mid/40 hover:text-emerald-deep"
            >
              <ArrowLeft size={13} />
              Back to site
            </Link>
          </Container>
        </header>

        {/* Centered content */}
        <div className="relative z-10 flex flex-1 items-center">
          <Container size="sm" className="w-full py-8">
            <div className="mx-auto max-w-xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-bright opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-mid" />
                </span>
                Swiftly Academy · Waitlist
              </span>
              <h1 className="mt-5 font-display font-extrabold text-4xl md:text-5xl leading-[1.06] tracking-display text-ink">
                Teaching AI in the{" "}
                <span className="text-emerald-deep">modern world.</span>
              </h1>
              <p className="mt-4 text-ink-muted leading-relaxed">
                Hands-on skills that actually ship, taught by builders who use
                AI every day. First cohorts are small and{" "}
                <span className="font-semibold text-ink">
                  slots are limited
                </span>
                .
              </p>
            </div>

            <div className="mt-8">
              <WaitlistForm />
            </div>

            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-subtle">
              {assurances.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-base" />
                  {item}
                </li>
              ))}
            </ul>
          </Container>
        </div>

        {/* Slim legal line */}
        <footer className="relative z-10">
          <Container
            size="xl"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 py-6 text-center text-xs text-ink-subtle"
          >
            <span suppressHydrationWarning>
              © {new Date().getFullYear()} {SITE.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>Built in {SITE.location}</span>
            <span aria-hidden="true">·</span>
            <Link
              href="/contact"
              className="transition-colors hover:text-emerald-deep"
            >
              Contact
            </Link>
          </Container>
        </footer>
      </section>
    </>
  );
}
