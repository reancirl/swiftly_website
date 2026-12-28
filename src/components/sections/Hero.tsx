import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { FishIcon } from "@/components/brand/FishIcon";
import { HeroShowcase } from "@/components/sections/HeroShowcase";
import { SITE } from "@/lib/utils";

const CREW_AVATARS = [
  { name: "Reancirl", src: "/images/team/reancirl-balaba-v2.jpg" },
  { name: "Chermae", src: "/images/team/chermae-balaba.jpg" },
  { name: "Dean Mark", src: "/images/team/dean-mark-belano.jpg" },
  { name: "Grant Gil", src: "/images/team/grant-gil-villareal.jpg" },
  { name: "Luigie", src: "/images/team/luigie-cyril-francis-posod.jpg" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Pure radial-gradient mint wash for fast GPU rendering */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_38%_at_50%_0%,rgba(228,247,237,0.75),transparent_70%)]"
      />

      {/* Centered playful headline block */}
      <Container
        size="xl"
        as="div"
        className="relative pt-10 pb-6 md:pt-16 md:pb-8 text-center"
      >
        {/* Top pill: dual identity (Agency + Product Studio) */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-border-soft bg-white px-3.5 py-1.5 shadow-xs">
          <FishIcon color="brand" size={18} />
          <span className="text-xs font-semibold text-ink">
            Software Agency &amp; Product Studio
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-gold-base"
          />
          <span className="font-mono text-[0.68rem] text-ink-subtle">
            Iligan City, PH
          </span>
        </div>

        {/* Headline + playful handwritten doodle arrow */}
        <div className="relative mx-auto mt-6 max-w-4xl">
          <h1 className="font-display font-extrabold text-[2.4rem] sm:text-5xl md:text-[3.75rem] leading-[1.04] tracking-display text-ink">
            At the forefront of tech,
            <br />
            creating{" "}
            <span className="relative inline-block text-emerald-deep">
              opportunities
              <svg
                aria-hidden="true"
                viewBox="0 0 280 14"
                fill="none"
                className="absolute -bottom-1.5 left-0 w-full h-3 overflow-visible"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 10.5C72 3 196 2 276 8.5"
                  stroke="#10B981"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M210 9.5C236 8.5 258 8 275 9"
                  stroke="#C9A227"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              </svg>
            </span>
            .
          </h1>

          {/* Playful handwritten annotation pointing into the showcase */}
          <div
            aria-hidden="true"
            className="hidden lg:flex flex-col items-center absolute -right-4 xl:right-2 top-6 rotate-6 select-none pointer-events-none"
          >
            <span className="font-hand text-xl font-semibold text-ink-muted leading-tight">
              Tap any build
              <br />
              to peek inside
            </span>
            <svg
              width="52"
              height="38"
              viewBox="0 0 52 38"
              fill="none"
              className="mt-0.5 text-emerald-mid"
            >
              <path
                d="M6 4C22 6 34 15 41 33"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M32 29L41.5 34L44 23.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-ink-muted">
          <span className="font-semibold text-ink">
            For the Glory of God.
          </span>{" "}
          We build custom software for growing teams alongside our own lineup of
          business apps and operational tools.
        </p>
      </Container>

      {/* Full-width visual showcase carousel */}
      <div className="relative">
        <HeroShowcase />
      </div>

      {/* Bottom trust pill + CTAs + quiet verse */}
      <Container
        size="xl"
        as="div"
        className="relative pt-6 pb-14 md:pt-8 md:pb-20 text-center"
      >
        <div className="flex flex-col items-center gap-5">
          {/* Real crew avatar stack + warm trust pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-border-soft bg-surface-soft px-4 py-2 shadow-2xs">
            <div className="flex -space-x-2">
              {CREW_AVATARS.map((member) => (
                <span
                  key={member.name}
                  className="relative inline-block h-7 w-7 overflow-hidden rounded-full ring-2 ring-white bg-emerald-soft"
                >
                  <Image
                    src={member.src}
                    alt={member.name}
                    fill
                    sizes="28px"
                    className="object-cover object-[50%_25%]"
                  />
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
              <Sparkles
                size={13}
                className="text-gold-base"
                aria-hidden="true"
              />
              Custom client engineering + our own Swiftly PH products
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Button href="/products" variant="primary" size="lg">
              Explore our products
              <ArrowRight size={16} />
            </Button>
            <Button href="#projects" variant="outline" size="lg">
              Featured client projects
            </Button>
          </div>

          <p className="mt-2 max-w-xl font-serif italic text-xs sm:text-sm text-ink-muted leading-relaxed">
            “{SITE.verse.text}”
            <span className="ml-2 not-italic font-mono text-[0.68rem] uppercase tracking-[0.14em] text-gold-dark">
              {SITE.verse.reference}
            </span>
          </p>
        </div>
      </Container>
    </section>
  );
}
