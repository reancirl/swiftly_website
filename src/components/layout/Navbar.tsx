"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "./Container";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/work", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Journal" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = React.useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-colors duration-200 bg-white/95",
          scrolled
            ? "border-b border-border-soft shadow-[0_4px_20px_-14px_rgba(16,25,21,0.14)]"
            : "border-b border-transparent",
        )}
      >
        <Container size="xl">
          <nav
            aria-label="Primary"
            className="flex h-16 md:h-20 items-center justify-between"
          >
            <Link
              href="/"
              aria-label="Swiftlyph home"
              className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-mid/40 rounded-lg"
            >
              <Logo variant="light" size={38} priority />
            </Link>

            <ul className="hidden md:flex items-center gap-1 rounded-full border border-border-soft/80 bg-surface-soft/80 p-1">
              {NAV_LINKS.map((link) => {
                const isAnchor = link.href.startsWith("/#");
                const active = !isAnchor && pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200",
                        active
                          ? "bg-white text-emerald-deep shadow-xs ring-1 ring-border-soft"
                          : "text-ink-muted hover:text-ink hover:bg-white/70",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="hidden md:flex items-center gap-2">
              <Button href="/contact" variant="primary" size="sm">
                Say hi
                <ArrowUpRight size={14} />
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-border-soft bg-white text-ink hover:border-emerald-mid/40 transition-colors"
            >
              <Menu size={20} />
            </button>
          </nav>
        </Container>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] bg-white text-ink flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between h-16 px-6 border-b border-border-soft">
            <Logo variant="light" size={34} />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-border-soft text-ink"
            >
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 px-6 pt-10 overflow-y-auto">
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => {
                const isAnchor = link.href.startsWith("/#");
                const active = !isAnchor && pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMobile}
                      className={cn(
                        "block font-display font-bold text-3xl tracking-display py-1 transition-colors",
                        active ? "text-emerald-deep" : "text-ink hover:text-emerald-mid",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/waitlist"
                  onClick={closeMobile}
                  className="block font-display font-bold text-3xl tracking-display py-1 text-ink-muted hover:text-emerald-mid transition-colors"
                >
                  Academy Waitlist
                </Link>
              </li>
            </ul>
          </div>
          <div className="px-6 pb-8 pt-6 border-t border-border-soft">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={closeMobile}
            >
              Say hi
              <ArrowUpRight size={16} />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
