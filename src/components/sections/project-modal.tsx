"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  X,
  Target,
  Lightbulb,
  ListChecks,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/badge";
import { ProjectVisual } from "./project-visual";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape; lock background scroll while open.
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    // Move focus into the dialog.
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
            tabIndex={-1}
            initial={{ opacity: 0, y: reduce ? 0 : 40, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : 40, scale: reduce ? 1 : 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl glass-strong shadow-soft outline-none sm:rounded-3xl"
          >
            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/40 text-white/80 backdrop-blur-sm transition-colors hover:bg-black/60 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-5 sm:p-8">
              <ProjectVisual project={project} />

              <div className="mt-6">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  {project.overview}
                </p>
              </div>

              {/* Detail blocks */}
              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <DetailBlock
                  icon={<AlertTriangle className="h-4 w-4" />}
                  title="The challenge"
                  tone="amber"
                >
                  <ul className="space-y-2">
                    {project.challenges.map((c, i) => (
                      <li key={i} className="flex gap-2 text-sm text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-400/70" />
                        <span className="leading-relaxed">{c}</span>
                      </li>
                    ))}
                  </ul>
                </DetailBlock>

                <DetailBlock
                  icon={<Lightbulb className="h-4 w-4" />}
                  title="The solution"
                  tone="purple"
                >
                  <p className="text-sm leading-relaxed text-muted">
                    {project.solution}
                  </p>
                </DetailBlock>

                <DetailBlock
                  icon={<ListChecks className="h-4 w-4" />}
                  title="Key features"
                  tone="blue"
                >
                  <ul className="space-y-2">
                    {project.features.map((f, i) => (
                      <li key={i} className="flex gap-2 text-sm text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-blue" />
                        <span className="leading-relaxed">{f}</span>
                      </li>
                    ))}
                  </ul>
                </DetailBlock>

                <DetailBlock
                  icon={<TrendingUp className="h-4 w-4" />}
                  title="Business impact"
                  tone="cyan"
                >
                  <ul className="space-y-2">
                    {project.businessImpact.map((b, i) => (
                      <li key={i} className="flex gap-2 text-sm text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-cyan" />
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </DetailBlock>
              </div>

              {/* Tech */}
              <div className="mt-7 border-t border-white/[0.06] pt-6">
                <div className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                  <Target className="h-4 w-4 text-accent-purple" />
                  Technology
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technology.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DetailBlock({
  icon,
  title,
  tone,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  tone: "amber" | "purple" | "blue" | "cyan";
  children: React.ReactNode;
}) {
  const toneClasses: Record<typeof tone, string> = {
    amber: "text-amber-400",
    purple: "text-accent-purple",
    blue: "text-accent-blue",
    cyan: "text-accent-cyan",
  };
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
      <div
        className={`mb-3 inline-flex items-center gap-2 text-sm font-semibold ${toneClasses[tone]}`}
      >
        {icon}
        {title}
      </div>
      {children}
    </div>
  );
}
