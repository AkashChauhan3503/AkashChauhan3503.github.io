"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, CheckCircle2, MapPin } from "lucide-react";
import { experienceContent, experience } from "@/content/experience";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <Section id="experience">
      <SectionHeading
        eyebrow={experienceContent.eyebrow}
        heading={experienceContent.heading}
        subheading={experienceContent.subheading}
      />

      <div ref={ref} className="relative mx-auto mt-14 max-w-3xl">
        {/* Track */}
        <div className="absolute left-[19px] top-2 h-full w-px bg-white/[0.08] sm:left-[27px]" />
        {/* Animated fill */}
        <motion.div
          aria-hidden
          style={{ scaleY: lineScale }}
          className="absolute left-[19px] top-2 h-full w-px origin-top bg-[linear-gradient(180deg,#3b82f6,#8b5cf6,#22d3ee)] sm:left-[27px]"
        />

        <div className="space-y-10">
          {experience.map((item, i) => (
            <Reveal key={`${item.company}-${i}`} delay={i * 0.05}>
              <div className="relative pl-14 sm:pl-20">
                {/* Node */}
                <span className="absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full glass-strong ring-1 ring-white/10 sm:h-14 sm:w-14">
                  <Briefcase className="h-4 w-4 text-accent-blue sm:h-5 sm:w-5" />
                </span>

                <div className="ring-gradient rounded-3xl glass p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-gradient">
                        {item.company}
                      </p>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-muted">
                      {item.period}
                    </span>
                  </div>

                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>

                  <ul className="mt-5 grid gap-2.5">
                    {item.achievements.map((a, ai) => (
                      <li key={ai} className="flex gap-2.5 text-sm text-muted">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan/80" />
                        <span className="leading-relaxed">{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
