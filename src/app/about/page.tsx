import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { VerseBlock } from "@/components/brand/VerseBlock";
import { FishIcon } from "@/components/brand/FishIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTABand } from "@/components/sections/CTABand";
import { SITE } from "@/lib/utils";

const title = "About Swiftlyph";
const description =
  "At the forefront of technology, creating opportunities for the Glory of God. Meet the small crew of builders behind Swiftlyph in Iligan City, Philippines.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    url: `${SITE.url}/about`,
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
      name: "About",
      item: `${SITE.url}/about`,
    },
  ],
};

type TeamMember = {
  name: string;
  spiritualName?: string;
  position: string;
  image?: string;
};

const teamMembers: TeamMember[] = [
  {
    name: "Reancirl Balaba",
    spiritualName: "Ambassador",
    position: "Founder & Lead Builder",
    image: "/images/team/reancirl-balaba-v2.jpg",
  },
  {
    name: "Chermae Balaba",
    spiritualName: "Courageous",
    position: "Founder & Clinical Lead",
    image: "/images/team/chermae-balaba.jpg",
  },
  {
    name: "Dean Mark Belano",
    spiritualName: "Warrior",
    position: "Software Engineer",
    image: "/images/team/dean-mark-belano.jpg",
  },
  {
    name: "Grant Gil Villareal",
    spiritualName: "Called",
    position: "Software Engineer",
    image: "/images/team/grant-gil-villareal.jpg",
  },
  {
    name: "Luigie Cyril Francis Posod",
    spiritualName: "Chosen",
    position: "Software Engineer",
    image: "/images/team/luigie-cyril-francis-posod.jpg",
  },
  {
    name: "Lloyd Gonzaga",
    spiritualName: "Unshaken",
    position: "Software Engineer",
    image: "/images/team/lloyd-gonzaga.jpg",
  },
  {
    name: "Rayvaen Jay Bajao",
    position: "Project Manager",
    image: "/images/team/rayvaen-jay-bajao.jpg",
  },
  {
    name: "Zaphy Anobling",
    position: "QA Specialist",
    image: "/images/team/zaphy-anobling.jpg",
  },
];

const values = [
  {
    title: "Small crew, real ownership",
    body: "2 to 10 builders based in Iligan City with no layers or handoffs. The people you chat with are the ones writing the code.",
  },
  {
    title: "Create real opportunities",
    body: "We use development, SEO, content, and emerging tech to build digital products that genuinely open doors for people and businesses.",
  },
  {
    title: "For the Glory of God",
    body: "Our work is rooted in faith, honesty, and excellence, doing small things faithfully so big things can happen swiftly.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} id="about-breadcrumb" />

      {/* Hero */}
      <section className="pt-14 md:pt-20 pb-12 bg-white">
        <Container size="xl">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
              <FishIcon color="brand" size={16} />
              About the crew
            </span>
            <h1 className="mt-5 font-display font-extrabold text-4xl md:text-6xl tracking-display text-ink leading-[1.05]">
              At the forefront of tech,{" "}
              <span className="text-emerald-deep">
                creating opportunities.
              </span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-ink-muted leading-relaxed">
              We&rsquo;re a software development agency and product studio out
              of Brgy. Kiwalan, Iligan City, Philippines. We deliver custom
              software systems for clients and build our own operational
              products under Swiftly PH to open new opportunities and, above
              all, for the Glory of God.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {values.map((item, i) => (
              <div
                key={item.title}
                className="card-playful rounded-3xl border-2 border-border-soft bg-surface-soft p-6 hover:border-emerald-mid/40"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-soft font-mono text-xs font-semibold text-emerald-deep">
                  0{i + 1}
                </span>
                <h2 className="mt-4 font-display font-bold text-lg text-ink">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Verse card with subtle gold */}
      <section
        aria-label="Isaiah 60:22"
        className="py-12 md:py-16 bg-surface-soft border-y border-border-soft"
      >
        <Container size="lg">
          <div className="rounded-3xl border-2 border-border-soft bg-white p-8 md:p-12 shadow-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-base/35 bg-gold-light/30 px-3 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-gold-dark">
              Why 6022 · Where our name comes from
            </span>
            <VerseBlock size="lg" className="mt-6" />
            <p className="mt-6 max-w-2xl text-sm md:text-base text-ink-muted leading-relaxed">
              We took the name Swiftly from this verse. We hold it as a joyful
              working posture: small, faithful builds compound, and in its time
              ambitious things happen swiftly.
            </p>
          </div>
        </Container>
      </section>

      {/* Team */}
      <section
        aria-labelledby="team-heading"
        className="py-16 md:py-24 bg-white"
      >
        <Container size="xl">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-soft px-3.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep">
              The people
            </span>
            <h2
              id="team-heading"
              className="mt-4 font-display font-extrabold text-3xl md:text-4xl tracking-display text-ink leading-[1.1]"
            >
              Meet the builders.
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              The humans behind the commits, shipping out of Iligan City with
              founders and teams around the globe.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {teamMembers.map((member) => {
              const initials = member.name
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("");
              return (
                <li
                  key={member.name}
                  className="card-playful group rounded-3xl border-2 border-border-soft overflow-hidden bg-white hover:border-emerald-mid/45"
                >
                  <div className="relative aspect-[4/5] bg-surface-soft border-b border-border-soft flex items-center justify-center overflow-hidden">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <span className="font-display font-bold text-4xl text-emerald-deep">
                        {initials}
                      </span>
                    )}
                    {member.spiritualName && (
                      <span className="absolute left-3 bottom-3 rounded-full bg-white/95 border border-gold-base/35 px-2.5 py-0.5 font-serif italic text-[0.72rem] text-gold-dark shadow-xs">
                        &ldquo;{member.spiritualName}&rdquo;
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-bold text-base text-ink leading-tight">
                      {member.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-emerald-mid">
                      {member.position}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
