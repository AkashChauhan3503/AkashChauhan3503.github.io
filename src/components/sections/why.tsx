"use client";

import { whyContent, stats, valueProps } from "@/content/why";
import type { Stat } from "@/types";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { useCountUp } from "@/hooks/use-count-up";

/** Splits "15+" into { num: 15, suffix: "+" } so we can animate the number. */
function parseStat(value: string): { num: number; suffix: string } {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { num: 0, suffix: value };
  return { num: parseInt(match[1] ?? "0", 10), suffix: match[2] ?? "" };
}

export function Why() {
  return (
    <Section id="why" divider>
      <SectionHeading
        index="07"
        eyebrow="Why work with me"
        heading={whyContent.heading}
        lede={whyContent.subheading}
      />

      {/* Stats as type, in a hairline grid */}
      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
        {stats.map((stat) => (
          <StatCell key={stat.label} stat={stat} />
        ))}
      </div>

      {/* Value props as a clean three-up list */}
      <RevealGroup className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-3">
        {valueProps.map((vp) => {
          const Icon = vp.icon;
          return (
            <RevealItem key={vp.title}>
              <div className="border-t border-border pt-5">
                <Icon className="h-5 w-5 text-accent" />
                <h3 className="mt-3 text-base font-semibold text-foreground">
                  {vp.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {vp.description}
                </p>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}

function StatCell({ stat }: { stat: Stat }) {
  const { num, suffix } = parseStat(stat.value);
  const { value, ref } = useCountUp(num);

  return (
    <Reveal className="bg-background p-6 sm:p-8">
      <p className="text-5xl font-semibold tracking-tight text-foreground">
        <span ref={ref}>{value}</span>
        <span className="text-accent">{suffix}</span>
      </p>
      <p className="mt-3 text-sm font-medium text-foreground">{stat.label}</p>
      <p className="mt-1 text-sm text-muted">{stat.description}</p>
    </Reveal>
  );
}
