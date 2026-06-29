import { GraduationCap, Award, MapPin } from "lucide-react";
import { aboutContent, education, certifications } from "@/content/about";
import { siteConfig } from "@/constants/site";
import { Section } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
        {/* Left: story */}
        <div>
          <Reveal>
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-accent-purple" />
              {aboutContent.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 max-w-xl text-balance text-display-sm font-semibold text-foreground">
              {aboutContent.heading}
            </h2>
          </Reveal>

          <div className="mt-6 space-y-4">
            {aboutContent.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.05}>
                <p className="text-base leading-relaxed text-muted">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-7 inline-flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4 text-accent-cyan" />
              {siteConfig.location}
            </div>
          </Reveal>

          {/* Education + certification */}
          <RevealGroup className="mt-8 grid gap-4 sm:grid-cols-2" stagger={0.1}>
            {education.map((e) => (
              <RevealItem key={e.institution}>
                <div className="rounded-2xl glass p-5">
                  <GraduationCap className="h-5 w-5 text-accent-blue" />
                  <p className="mt-3 text-sm font-semibold text-foreground">
                    {e.degree}, {e.field}
                  </p>
                  <p className="mt-1 text-sm text-muted">{e.institution}</p>
                  <p className="mt-0.5 text-xs text-muted/80">{e.period}</p>
                </div>
              </RevealItem>
            ))}
            {certifications.map((c) => (
              <RevealItem key={c.title}>
                <div className="rounded-2xl glass p-5">
                  <Award className="h-5 w-5 text-accent-purple" />
                  <p className="mt-3 text-sm font-semibold text-foreground">
                    {c.title}
                  </p>
                  <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                  <p className="mt-0.5 text-xs text-muted/80">{c.issued}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        {/* Right: core values */}
        <div className="lg:pt-14">
          <RevealGroup className="grid gap-4 sm:grid-cols-2" stagger={0.09}>
            {aboutContent.values.map((value) => (
              <RevealItem key={value.title}>
                <div className="ring-gradient group h-full rounded-2xl glass p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.04] text-accent-purple ring-1 ring-white/10">
                    <value.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}
