import { skillsContent, skillGroups } from "@/content/skills";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

export function Skills() {
  return (
    <Section id="skills" divider>
      <SectionHeading
        index="05"
        eyebrow="Capabilities"
        heading={skillsContent.heading}
        lede={skillsContent.subheading}
      />

      {/* Dense, table-like rows — category on the left, stack on the right. */}
      <RevealGroup className="mt-12 border-t border-border">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <RevealItem key={group.title}>
              <div className="grid grid-cols-1 gap-3 border-b border-border py-5 sm:grid-cols-[200px_1fr] sm:gap-8 sm:py-6">
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-muted" />
                  <h3 className="text-sm font-semibold text-foreground">
                    {group.title}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-x-2 gap-y-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[13px] text-foreground/80 transition-colors hover:border-border-strong hover:text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
