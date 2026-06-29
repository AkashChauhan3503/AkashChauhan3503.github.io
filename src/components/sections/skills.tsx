"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skillsContent, skillGroups } from "@/content/skills";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const ease = [0.22, 1, 0.36, 1] as const;

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow={skillsContent.eyebrow}
        heading={skillsContent.heading}
        subheading={skillsContent.subheading}
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <SkillCard key={group.title} group={group} index={i} />
        ))}
      </div>
    </Section>
  );
}

function SkillCard({
  group,
  index,
}: {
  group: (typeof skillGroups)[number];
  index: number;
}) {
  const reduce = useReducedMotion();
  const Icon = group.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease, delay: (index % 3) * 0.08 }}
    >
      <SpotlightCard className="h-full p-6">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.04] text-accent-blue ring-1 ring-white/10 transition-colors group-hover:text-accent-cyan">
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="text-base font-semibold text-foreground">
            {group.title}
          </h3>
        </div>

        <ul className="mt-5 flex flex-wrap gap-2">
          {group.skills.map((skill, si) => (
            <motion.li
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.3,
                delay: reduce ? 0 : 0.15 + si * 0.04,
              }}
              className="cursor-default rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-muted transition-all duration-200 hover:border-accent-purple/40 hover:bg-accent-purple/10 hover:text-foreground"
            >
              {skill}
            </motion.li>
          ))}
        </ul>
      </SpotlightCard>
    </motion.div>
  );
}
