"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { projectsContent, projects } from "@/content/projects";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { ProjectVisual } from "./project-visual";
import { ProjectModal } from "./project-modal";

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const [featured, ...rest] = projects;

  return (
    <Section id="work" divider>
      <SectionHeading
        index="01"
        eyebrow="Selected work"
        heading={projectsContent.heading}
        lede={projectsContent.subheading}
      />

      {/* Featured project — larger, with visual + 3D tilt + spotlight */}
      {featured && (
        <Reveal className="mt-12">
          <TiltCard className="rounded-2xl">
          <button
            type="button"
            onClick={() => setActive(featured)}
            aria-label={`View ${featured.title} case study`}
            className="group grid w-full gap-6 rounded-2xl border border-border bg-surface p-4 text-left shadow-card transition-all duration-300 hover:border-border-strong hover:shadow-lift sm:p-6 md:grid-cols-2 md:items-center md:gap-10"
          >
            <ProjectVisual project={featured} priority />
            <div className="md:pr-4 [transform:translateZ(40px)]">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent">01</span>
                <Badge tone="accent">Featured</Badge>
              </div>
              <h3 className="mt-3 font-display text-h3 text-foreground">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-prose text-pretty text-sm leading-relaxed text-muted">
                {featured.overview}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {featured.technology.slice(0, 5).map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                View case study
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </button>
          </TiltCard>
        </Reveal>
      )}

      {/* Remaining projects — indexed list */}
      <RevealGroup className="mt-4 border-t border-border">
        {rest.map((project, i) => (
          <RevealItem key={project.slug}>
            <button
              type="button"
              onClick={() => setActive(project)}
              aria-label={`View ${project.title} case study`}
              className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-border py-5 text-left transition-colors hover:bg-surface-2 sm:gap-6 sm:py-6"
            >
              <span className="font-mono text-xs text-muted tnum">
                {String(i + 2).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-xl text-foreground sm:text-2xl">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {project.category}
                  </span>
                </div>
                <p className="mt-1 line-clamp-1 max-w-2xl text-sm text-muted">
                  {project.tagline}
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </button>
          </RevealItem>
        ))}
      </RevealGroup>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </Section>
  );
}
