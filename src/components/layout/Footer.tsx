import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { VerseBlock } from "@/components/brand/VerseBlock";
import { Container } from "./Container";
import { SITE } from "@/lib/utils";

function FacebookIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.25-1.5 1.5-1.5H17V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10.5H7.6v3h2.7V21h3.2z" />
    </svg>
  );
}

function InstagramIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="4.5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4.5 8.5h3v11h-3v-11zM6 4a1.7 1.7 0 1 0 0 3.4A1.7 1.7 0 0 0 6 4zm4 4.5h2.9v1.5h.04c.4-.75 1.4-1.55 2.86-1.55 3 0 3.6 1.97 3.6 4.55V19.5h-3v-5.4c0-1.3-.02-2.97-1.8-2.97-1.8 0-2.07 1.4-2.07 2.85V19.5H10v-11z" />
    </svg>
  );
}

function XIcon({ size = 13 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const linkColumns = [
  {
    heading: "Explore",
    links: [
      { href: "/services", label: "Services" },
      { href: "/products", label: "Products" },
      { href: "/work", label: "Featured Projects" },
      { href: "/pricing", label: "Pricing" },
      { href: "/blog", label: "Journal" },
      { href: "/about", label: "About the crew" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { href: "/contact", label: "Say hi" },
      { href: "/waitlist", label: "Swiftly Academy" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="bg-surface-soft border-t border-border-soft mt-16"
      aria-label="Footer"
    >
      <Container size="xl" className="py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          <div className="md:col-span-5">
            <Logo variant="light" size={38} />
            <p className="mt-4 text-ink-muted max-w-sm leading-relaxed text-sm">
              {SITE.tagline}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-white px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-emerald-mid/45 hover:text-emerald-deep transition-colors"
              >
                <Mail size={14} className="text-emerald-mid" />
                {SITE.email}
              </a>
              <div className="flex items-center gap-1.5">
                <a
                  href={SITE.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Swiftly on Facebook"
                  className="inline-flex items-center justify-center h-8 w-8 rounded-full border border-border-soft bg-white text-ink-muted hover:text-emerald-deep hover:border-emerald-mid/45 hover:-translate-y-0.5 transition-all"
                >
                  <FacebookIcon />
                </a>
                <a
                  href={SITE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Swiftly on LinkedIn"
                  className="inline-flex items-center justify-center h-8 w-8 rounded-full border border-border-soft bg-white text-ink-muted hover:text-emerald-deep hover:border-emerald-mid/45 hover:-translate-y-0.5 transition-all"
                >
                  <LinkedinIcon />
                </a>
                <a
                  href={SITE.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Swiftly on Instagram"
                  className="inline-flex items-center justify-center h-8 w-8 rounded-full border border-border-soft bg-white text-ink-muted hover:text-emerald-deep hover:border-emerald-mid/45 hover:-translate-y-0.5 transition-all"
                >
                  <InstagramIcon />
                </a>
                <a
                  href={SITE.social.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Swiftly on X"
                  className="inline-flex items-center justify-center h-8 w-8 rounded-full border border-border-soft bg-white text-ink-muted hover:text-emerald-deep hover:border-emerald-mid/45 hover:-translate-y-0.5 transition-all"
                >
                  <XIcon />
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-8 md:justify-items-end">
            {linkColumns.map((col) => (
              <div key={col.heading} className="md:min-w-[140px]">
                <h2 className="label-eyebrow text-emerald-deep">
                  {col.heading}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-ink-muted hover:text-emerald-deep text-sm font-medium transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border-soft flex flex-col md:flex-row md:items-end justify-between gap-6">
          <VerseBlock size="sm" className="max-w-xl" />
          <p className="text-xs text-ink-subtle shrink-0 font-mono" suppressHydrationWarning>
            © {year} {SITE.name} · {SITE.location}
          </p>
        </div>
      </Container>
    </footer>
  );
}
