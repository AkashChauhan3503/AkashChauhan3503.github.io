import type { Project } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Clean, themed "cover" for a project — a bordered panel with a dotted
 * texture, the project monogram, and metadata. A restrained placeholder that
 * can be swapped for a real screenshot at `public/projects/<slug>.png`.
 */
export function ProjectVisual({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const monogram = project.title
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-surface-2",
        className
      )}
    >
      <div aria-hidden className="absolute inset-0 bg-dots opacity-70" />

      <div className="absolute inset-0 flex flex-col justify-between p-5">
        <div className="flex items-start justify-between">
          <div className="grid h-12 w-12 place-items-center rounded-lg border border-border-strong bg-background text-lg font-semibold text-foreground">
            {monogram}
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            {project.category}
          </span>
        </div>
        <p className="max-w-[92%] text-sm font-medium text-foreground/90">
          {project.tagline}
        </p>
      </div>
    </div>
  );
}
