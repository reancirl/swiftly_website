import { ArrowRight, Mail } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { FishIcon } from "@/components/brand/FishIcon";
import { SITE } from "@/lib/utils";

const FLOATING_CHIPS = [
  { label: "Custom Software", tilt: "-rotate-2" },
  { label: "ERPs", tilt: "rotate-2" },
  { label: "Operations", tilt: "-rotate-1" },
  { label: "AI Workspaces", tilt: "rotate-1" },
  { label: "Storefronts", tilt: "-rotate-2" },
];

export function CTABand() {
  return (
    <section aria-labelledby="cta-heading" className="py-16 md:py-24 bg-white">
      <Container size="xl">
        <div className="relative overflow-hidden rounded-[2rem] border-2 border-emerald-mid/20 bg-[radial-gradient(ellipse_55%_70%_at_95%_10%,rgba(228,247,237,0.9),transparent_65%),radial-gradient(ellipse_40%_50%_at_85%_95%,rgba(246,233,190,0.4),transparent_65%),#f6faf7] px-7 py-12 sm:px-12 sm:py-16 md:px-16 shadow-[0_12px_0_-6px_rgba(16,185,129,0.14)]">

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-border-soft px-3.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-mid animate-pulse" />
                Say hi
              </span>

              <h2
                id="cta-heading"
                className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-display leading-[1.06] text-ink"
              >
                Got something exciting to{" "}
                <span className="text-emerald-deep">ship?</span>
              </h2>

              <p className="mt-4 text-base md:text-lg text-ink-muted leading-relaxed max-w-xl">
                We&rsquo;re a small, friendly crew with no sales decks or
                corporate hoops. Send a quick note about what you&rsquo;re
                building and let&rsquo;s see how we can help.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button href="/contact" variant="primary" size="lg">
                  Start a chat
                  <ArrowRight size={16} />
                </Button>
                <Button
                  href={`mailto:${SITE.email}`}
                  variant="outline"
                  size="lg"
                >
                  <Mail size={15} className="text-emerald-mid" />
                  {SITE.email}
                </Button>
              </div>
            </div>

            {/* Playful sticker cluster + floating fish */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-5">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white border-2 border-border-soft shadow-sm">
                <FishIcon color="brand" size={44} />
              </div>
              <div className="flex flex-wrap lg:justify-end gap-2">
                {FLOATING_CHIPS.map((chip) => (
                  <span
                    key={chip.label}
                    className={`inline-flex items-center rounded-full border border-border-soft bg-white px-3.5 py-1.5 text-xs font-bold text-ink shadow-2xs transition-transform duration-200 hover:rotate-0 hover:-translate-y-0.5 ${chip.tilt}`}
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
