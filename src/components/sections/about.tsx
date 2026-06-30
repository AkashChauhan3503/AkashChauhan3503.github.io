import Image from "next/image";
import { aboutContent, education, certifications } from "@/content/about";
import { siteConfig } from "@/constants/site";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

export function About() {
  return (
    <Section id="about" divider>
      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        {/* Narrative */}
        <div>
          <SectionHeading
            index="04"
            eyebrow="About"
            heading={aboutContent.heading}
          />

          <div className="mt-8 space-y-5 max-w-prose">
            {aboutContent.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.05 + i * 0.05}>
                <p className="text-pretty text-[15px] leading-relaxed text-muted">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Values as a clean numbered list, not cards */}
          <RevealGroup className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {aboutContent.values.map((value) => (
              <RevealItem key={value.title}>
                <div className="border-t border-border pt-4">
                  <div className="flex items-center gap-2">
                    <value.icon className="h-4 w-4 text-accent" />
                    <h3 className="text-sm font-semibold text-foreground">
                      {value.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        {/* Facts panel */}
        <div className="lg:pt-2">
          <Reveal delay={0.1}>
            <div className="sticky top-24 overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
              <div className="relative aspect-[4/5] border-b border-border">
                <Image
                  src="/portrait.webp"
                  alt={`${siteConfig.name}, ${siteConfig.role}`}
                  width={900}
                  height={1100}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="h-full w-full object-cover"
                />
              </div>
              <dl className="divide-y divide-border text-sm">
                <Fact label="Location" value={siteConfig.location} />
                <Fact label="Experience" value="3+ years" />
                <Fact label="Focus" value="Full-stack · Mobile · APIs" />
                <Fact label="Availability" value="Freelance · Contract · Remote" />
              </dl>

              <div className="border-t border-border p-5">
                <p className="label mb-3 uppercase tracking-wider">Education</p>
                {education.map((e) => (
                  <div key={e.institution}>
                    <p className="text-sm font-medium text-foreground">
                      {e.degree}, {e.field}
                    </p>
                    <p className="mt-0.5 text-sm text-muted">{e.institution}</p>
                    <p className="mt-0.5 font-mono text-xs text-muted">
                      {e.period}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-border p-5">
                <p className="label mb-3 uppercase tracking-wider">
                  Certification
                </p>
                {certifications.map((c) => (
                  <div key={c.title}>
                    <p className="text-sm font-medium text-foreground">
                      {c.title}
                    </p>
                    <p className="mt-0.5 text-sm text-muted">{c.issuer}</p>
                    <p className="mt-0.5 font-mono text-xs text-muted">
                      {c.issued}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 py-3.5">
      <dt className="font-mono text-xs text-muted">{label}</dt>
      <dd className="text-right text-sm font-medium text-foreground">{value}</dd>
    </div>
  );
}
