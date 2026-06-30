import { processContent, processSteps } from "@/content/process";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

export function Process() {
  return (
    <Section id="process" divider>
      <SectionHeading
        index="03"
        eyebrow="How I work"
        heading={processContent.heading}
        lede={processContent.subheading}
      />

      <RevealGroup className="mt-12 grid gap-x-12 gap-y-0 md:grid-cols-2">
        {processSteps.map((step) => {
          const Icon = step.icon;
          return (
            <RevealItem key={step.number}>
              <div className="flex gap-5 border-t border-border py-6">
                <span className="font-display text-3xl leading-none text-accent tnum">
                  {step.number}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-muted" />
                    <h3 className="text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
