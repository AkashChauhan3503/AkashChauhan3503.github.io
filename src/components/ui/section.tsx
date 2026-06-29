import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  /** Constrain inner content width. */
  containerClassName?: string;
}

/** Standard section shell: padding rhythm + centered container. */
export function Section({
  id,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section id={id} className={cn("section relative", className)} {...props}>
      <div className={cn("container", containerClassName)}>{children}</div>
    </section>
  );
}
