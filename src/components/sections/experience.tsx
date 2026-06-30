import { experienceContent, experience } from "@/content/experience";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Experience() {
  return (
    <Section id="experience" divider>
      <SectionHeading
        index="03"
        eyebrow="Experience"
        heading={experienceContent.heading}
        lede={experienceContent.subheading}
      />

      <div className="mt-12 space-y-12">
        {experience.map((item, i) => (
          <Reveal key={`${item.company}-${i}`}>
            <article className="grid gap-6 md:grid-cols-[240px_1fr] md:gap-12">
              {/* Meta column */}
              <div className="md:border-l-2 md:border-accent md:pl-5">
                <p className="font-mono text-xs text-muted tnum">{item.period}</p>
                <h3 className="mt-2 font-display text-h3 text-foreground">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm text-muted">{item.company}</p>
                <p className="mt-0.5 font-mono text-xs text-muted">
                  {item.location}
                </p>
              </div>

              {/* Detail column */}
              <div>
                <p className="max-w-prose text-pretty text-[15px] leading-relaxed text-foreground/90">
                  {item.summary}
                </p>
                <ul className="mt-6 grid gap-3">
                  {item.achievements.map((a, ai) => (
                    <li
                      key={ai}
                      className="flex gap-3 border-t border-border pt-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="select-none font-mono text-xs text-accent">
                        {String(ai + 1).padStart(2, "0")}
                      </span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
