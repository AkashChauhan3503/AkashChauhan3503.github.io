import Image from "next/image";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Project cover — a generated WebP brand image (public/projects/<slug>.webp)
 * with explicit dimensions to avoid layout shift. To use a real screenshot,
 * replace that file with your own WebP at the same path/aspect ratio.
 */
export function ProjectVisual({
  project,
  className,
  priority = false,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-surface-2",
        className
      )}
    >
      <Image
        src={`/projects/${project.slug}.webp`}
        alt={`${project.title} — ${project.category}`}
        width={1000}
        height={625}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes="(max-width: 768px) 100vw, 600px"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  );
}
