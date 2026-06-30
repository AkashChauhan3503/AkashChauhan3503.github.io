import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  containerClassName?: string;
  /** Draw a hairline divider across the top of the section. */
  divider?: boolean;
}

/** Standard section shell: vertical rhythm + centered container. */
export function Section({
  id,
  className,
  containerClassName,
  divider = false,
  children,
  ...props
}: SectionProps) {
  return (
    <section id={id} className={cn("section", className)} {...props}>
      <div className={cn("container", containerClassName)}>
        {divider && <hr className="mb-14 border-border md:mb-20" />}
        {children}
      </div>
    </section>
  );
}
