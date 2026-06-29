import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "default" | "accent";
}

/** Small pill used for tech tags and category labels. */
export function Badge({
  className,
  tone = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors",
        tone === "default" &&
          "border-white/10 bg-white/[0.04] text-muted hover:text-foreground hover:border-white/20",
        tone === "accent" &&
          "border-accent-purple/30 bg-accent-purple/10 text-accent-purple",
        className
      )}
      {...props}
    />
  );
}
