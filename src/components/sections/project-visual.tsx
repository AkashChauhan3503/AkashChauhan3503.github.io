import type { Project } from "@/types";
import { cn } from "@/lib/utils";

const accentMap: Record<Project["accent"], { from: string; to: string; glow: string }> = {
  blue: {
    from: "from-blue-500/25",
    to: "to-cyan-400/10",
    glow: "rgba(59,130,246,0.35)",
  },
  purple: {
    from: "from-violet-500/25",
    to: "to-fuchsia-400/10",
    glow: "rgba(139,92,246,0.35)",
  },
  cyan: {
    from: "from-cyan-400/25",
    to: "to-blue-500/10",
    glow: "rgba(34,211,238,0.32)",
  },
};

/**
 * Abstract hero "image" for a project card. A branded gradient panel with a
 * faint grid, soft glow and the project's monogram — a polished placeholder
 * that can be swapped for a real screenshot at `public/projects/<slug>.png`.
 */
export function ProjectVisual({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const accent = accentMap[project.accent];
  const monogram = project.title
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-2xl",
        className
      )}
    >
      {/* Gradient base */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br",
          accent.from,
          accent.to
        )}
      />
      <div className="absolute inset-0 bg-[#070b16]/40" />

      {/* Grid */}
      <div className="absolute inset-0 bg-grid-faint bg-[size:30px_30px] opacity-60" />

      {/* Glow */}
      <div
        aria-hidden
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl transition-transform duration-500 group-hover:scale-125"
        style={{ background: accent.glow }}
      />

      {/* Monogram + category */}
      <div className="absolute inset-0 flex flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-lg font-bold text-white backdrop-blur-sm ring-1 ring-white/15">
            {monogram}
          </span>
          <span className="rounded-full bg-black/30 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
            {project.category}
          </span>
        </div>
        <p className="max-w-[90%] text-sm font-medium text-white/90">
          {project.tagline}
        </p>
      </div>
    </div>
  );
}
