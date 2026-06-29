"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { projectsContent, projects } from "@/content/projects";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { ProjectVisual } from "./project-visual";
import { ProjectModal } from "./project-modal";

const ease = [0.22, 1, 0.36, 1] as const;

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <Section id="work">
      <SectionHeading
        eyebrow={projectsContent.eyebrow}
        heading={projectsContent.heading}
        subheading={projectsContent.subheading}
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={i}
            featured={i === 0}
            onOpen={() => setActive(project)}
          />
        ))}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </Section>
  );
}

function ProjectCard({
  project,
  index,
  featured,
  onOpen,
}: {
  project: Project;
  index: number;
  featured: boolean;
  onOpen: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease, delay: (index % 2) * 0.08 }}
      className={featured ? "md:col-span-2" : ""}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${project.title} case study`}
        data-cursor="hover"
        className="ring-gradient group block h-full w-full overflow-hidden rounded-3xl glass p-3 text-left transition-transform duration-300 hover:-translate-y-1"
      >
        <div
          className={
            featured
              ? "grid gap-5 sm:grid-cols-2 sm:items-center"
              : "flex flex-col"
          }
        >
          <ProjectVisual project={project} />

          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                {project.title}
              </h3>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/[0.04] text-muted ring-1 ring-white/10 transition-all duration-300 group-hover:bg-accent-purple/15 group-hover:text-foreground">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              {project.overview}
            </p>

            {project.metric && (
              <div className="mt-4 inline-flex items-baseline gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                <span className="text-sm font-semibold text-gradient">
                  {project.metric.value}
                </span>
                <span className="text-xs text-muted">
                  {project.metric.label}
                </span>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {project.technology.slice(0, featured ? 6 : 4).map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
              {project.technology.length > (featured ? 6 : 4) && (
                <Badge tone="accent">
                  +{project.technology.length - (featured ? 6 : 4)}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </button>
    </motion.article>
  );
}
