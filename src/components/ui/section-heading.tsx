import * as React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

interface SectionHeadingProps {
  /** Two-digit section index, e.g. "02". */
  index?: string;
  eyebrow: string;
  heading: React.ReactNode;
  lede?: string;
  className?: string;
}

/**
 * Editorial section header: a monospace "01 / Label" line, a left-aligned
 * heading, and an optional lede. Left-aligned by design (no centered stacks).
 */
export function SectionHeading({
  index,
  eyebrow,
  heading,
  lede,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Reveal>
        <div className="label flex items-center gap-2">
          {index && <span className="text-accent">{index}</span>}
          {index && <span className="text-border-strong">/</span>}
          <span className="uppercase tracking-wider">{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 text-balance text-h2 font-semibold text-foreground">
          {heading}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-prose text-pretty text-[15px] leading-relaxed text-muted">
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
