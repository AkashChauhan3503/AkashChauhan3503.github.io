"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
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

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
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
          className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="absolute inset-0 bg-foreground/20 backdrop-blur-[2px] dark:bg-background/70"
            onClick={onClose}
            aria-hidden
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
            tabIndex={-1}
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : 24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-border bg-background shadow-lift outline-none sm:rounded-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border p-5 sm:p-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-accent">
                    {project.category}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-h3 text-foreground">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-5 sm:p-6">
              <ProjectVisual project={project} />

              <p className="mt-6 text-pretty text-[15px] leading-relaxed text-foreground/90">
                {project.overview}
              </p>

              <div className="mt-8 space-y-8">
                <Block label="Challenge">
                  <ul className="space-y-2">
                    {project.challenges.map((c, i) => (
                      <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span className="font-mono text-xs text-muted-2">—</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </Block>

                <Block label="Solution">
                  <p className="text-sm leading-relaxed text-muted">
                    {project.solution}
                  </p>
                </Block>

                <div className="grid gap-8 sm:grid-cols-2">
                  <Block label="Key features">
                    <ul className="space-y-2">
                      {project.features.map((fe, i) => (
                        <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                          <span className="font-mono text-xs text-accent">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span>{fe}</span>
                        </li>
                      ))}
                    </ul>
                  </Block>

                  <Block label="Business impact">
                    <ul className="space-y-2">
                      {project.businessImpact.map((b, i) => (
                        <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                          <span className="font-mono text-xs text-muted-2">→</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </Block>
                </div>

                <Block label="Technology">
                  <div className="flex flex-wrap gap-2">
                    {project.technology.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>
                </Block>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-[140px_1fr] sm:gap-6">
      <p className="label uppercase tracking-wider">{label}</p>
      <div>{children}</div>
    </div>
  );
}
