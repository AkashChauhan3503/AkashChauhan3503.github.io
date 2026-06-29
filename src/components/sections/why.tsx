"use client";

import { motion } from "framer-motion";
import { whyContent, stats, valueProps } from "@/content/why";
import type { Stat } from "@/types";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { useCountUp } from "@/hooks/use-count-up";

const ease = [0.22, 1, 0.36, 1] as const;

/** Splits "15+" into { num: 15, suffix: "+" } so we can animate the number. */
function parseStat(value: string): { num: number; suffix: string } {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { num: 0, suffix: value };
  return { num: parseInt(match[1] ?? "0", 10), suffix: match[2] ?? "" };
}

export function Why() {
  return (
    <Section id="why">
      <SectionHeading
        eyebrow={whyContent.eyebrow}
        heading={whyContent.heading}
        subheading={whyContent.subheading}
      />

      {/* Stats */}
      <div className="mt-14 grid gap-5 sm:grid-cols-3">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} stat={stat} index={i} />
        ))}
      </div>

      {/* Value props */}
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        {valueProps.map((vp, i) => {
          const Icon = vp.icon;
          return (
            <motion.div
              key={vp.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease, delay: i * 0.08 }}
              className="ring-gradient flex h-full items-start gap-4 rounded-3xl glass p-6"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.04] text-accent-purple ring-1 ring-white/10">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {vp.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {vp.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const { num, suffix } = parseStat(stat.value);
  const { value, ref } = useCountUp(num);
  const Icon = stat.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55, ease, delay: index * 0.08 }}
      className="ring-gradient relative overflow-hidden rounded-3xl glass-strong p-7"
    >
      <div
        aria-hidden
        className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent-purple/10 blur-2xl"
      />
      <Icon className="h-6 w-6 text-accent-cyan" />
      <p className="mt-5 text-5xl font-bold tracking-tight text-foreground">
        <span ref={ref}>{value}</span>
        <span className="text-gradient">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-semibold text-foreground">{stat.label}</p>
      <p className="mt-1 text-sm text-muted">{stat.description}</p>
    </motion.div>
  );
}
