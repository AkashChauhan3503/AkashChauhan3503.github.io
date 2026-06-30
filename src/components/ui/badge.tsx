import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "default" | "accent";
}

/** Small monospace tag used for tech labels and metadata. */
export function Badge({ className, tone = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs",
        tone === "default" && "border-border bg-surface-2 text-muted",
        tone === "accent" &&
          "border-transparent bg-accent-soft text-accent",
        className
      )}
      {...props}
    />
  );
}
