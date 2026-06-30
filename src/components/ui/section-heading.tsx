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
 * Editorial section header: a monospace "(02) — Label" kicker, a serif
 * display heading, and an optional lede. Left-aligned by design.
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
        <div className="flex items-center gap-3 label">
          {index && <span className="text-accent tnum">({index})</span>}
          <span>{eyebrow}</span>
          <span aria-hidden className="h-px w-10 bg-border-strong" />
        </div>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-5 text-balance font-display text-h2 text-foreground">
          {heading}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted sm:text-base">
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
