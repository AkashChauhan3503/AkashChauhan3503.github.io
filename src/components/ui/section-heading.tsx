import * as React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

interface SectionHeadingProps {
  eyebrow: string;
  heading: React.ReactNode;
  subheading?: string;
  align?: "left" | "center";
  className?: string;
}

/** Consistent eyebrow + heading + subheading block used across sections. */
export function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        align === "left" && "items-start text-left",
        className
      )}
    >
      <Reveal>
        <span className="eyebrow">
          <span className="h-1 w-1 rounded-full bg-accent-purple" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="max-w-3xl text-balance text-display-sm font-semibold text-foreground">
          {heading}
        </h2>
      </Reveal>
      {subheading && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "max-w-2xl text-base leading-relaxed text-muted sm:text-lg",
              align === "center" && "mx-auto"
            )}
          >
            {subheading}
          </p>
        </Reveal>
      )}
    </div>
  );
}
