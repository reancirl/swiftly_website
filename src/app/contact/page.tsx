import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { FishIcon } from "@/components/brand/FishIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "./ContactForm";
import { findInquiryConfig } from "@/lib/inquiry-forms";
import { SITE } from "@/lib/utils";

const title = "Contact";
const description =
  "Request a product demo or book a service consultation with our builders in Iligan City, Philippines.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    url: `${SITE.url}/contact`,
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
      name: "Contact",
      item: `${SITE.url}/contact`,
    },
  ],
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${SITE.url}/contact`,
  about: {
    "@type": "Organization",
    name: SITE.name,
    email: SITE.email,
    url: SITE.url,
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; service?: string }>;
}) {
  const { product: rawProduct, service: rawService } = await searchParams;
  const activeConfig = findInquiryConfig(rawProduct, rawService);

  return (
    <>
      <JsonLd data={breadcrumbSchema} id="contact-breadcrumb" />
      <JsonLd data={contactSchema} id="contact-schema" />

      <section className="pt-14 md:pt-20 pb-10 bg-white">
        <Container size="xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
            {activeConfig ? activeConfig.badge : "Say hi"}
          </span>
          <h1 className="mt-5 max-w-2xl font-display font-extrabold text-4xl md:text-6xl tracking-display text-ink leading-[1.05]">
            {activeConfig ? (
              <>
                Let&rsquo;s talk about{" "}
                <span className="text-emerald-deep">{activeConfig.name}.</span>
              </>
            ) : (
              <>
                Let&rsquo;s build something{" "}
                <span className="text-emerald-deep">good together.</span>
              </>
            )}
          </h1>
          <p className="mt-5 max-w-xl text-base md:text-lg text-ink-muted leading-relaxed">
            {activeConfig
              ? activeConfig.intro
              : "Pick a specific product or service form below, or send us a general message and one of our builders will reply directly."}
          </p>
        </Container>
      </section>

      <section className="pb-20 md:pb-28 bg-white">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-border-soft bg-surface-soft/50 p-6 sm:p-8">
                <ContactForm initialOfferingId={activeConfig?.id ?? ""} />
              </div>
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-border-soft bg-surface-soft p-6 sm:p-8">
                <h2 className="label-eyebrow text-emerald-deep">Direct</h2>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Mail
                      size={17}
                      className="mt-0.5 shrink-0 text-emerald-mid"
                    />
                    <a
                      href={`mailto:${SITE.email}`}
                      className="font-semibold text-ink hover:text-emerald-deep transition-colors"
                    >
                      {SITE.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-emerald-mid"
                    />
                    <span className="text-ink-muted leading-relaxed">
                      Based in {SITE.location}. Working happily across US, EU,
                      and APAC time zones.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock
                      size={17}
                      className="mt-0.5 shrink-0 text-emerald-mid"
                    />
                    <span className="text-ink-muted">
                      Usually replies within 1 to 2 business days.
                    </span>
                  </li>
                </ul>

                <div className="mt-6 pt-5 border-t border-border-soft">
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-deep hover:text-emerald-mid"
                  >
                    Compare base pricing across all products &amp; services
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-emerald-deep/15 bg-emerald-soft/55 p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 bottom-4 opacity-20"
                >
                  <FishIcon color="brand" size={96} />
                </div>
                <p className="label-eyebrow text-emerald-deep">Small team</p>
                <p className="mt-2 font-display font-bold text-xl text-ink">
                  No sales layer.
                </p>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed max-w-xs">
                  Your message goes straight to the people who design and build
                  our custom systems and products.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
