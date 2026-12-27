import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { caseStudies } from "@/lib/content";

export function CompaniesStrip() {
  const seen = new Set<string>();
  const companies = caseStudies.filter((study) => {
    if (seen.has(study.client)) return false;
    seen.add(study.client);
    return true;
  });

  return (
    <section
      aria-label="Companies we have built with"
      className="border-y border-border-soft bg-surface-soft/70 py-7"
    >
      <Container size="xl">
        <div className="flex flex-col gap-4">
          <p className="label-eyebrow text-ink-subtle text-center sm:text-left">
            Companies &amp; founders we&rsquo;ve built with
          </p>
          <ul className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {companies.map((company, idx) => (
              <li key={company.slug}>
                <Link
                  href={`/work/${company.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-border-soft bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-muted transition-colors duration-150 hover:border-emerald-mid/45 hover:text-emerald-deep"
                >
                  <span
                    aria-hidden="true"
                    className={
                      idx % 4 === 0
                        ? "h-1.5 w-1.5 rounded-full bg-gold-base"
                        : "h-1.5 w-1.5 rounded-full bg-emerald-mid/70 group-hover:bg-emerald-mid"
                    }
                  />
                  {company.client}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
