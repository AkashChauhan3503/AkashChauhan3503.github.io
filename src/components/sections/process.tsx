"use client";

import { motion } from "framer-motion";
import { processContent, processSteps } from "@/content/process";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const ease = [0.22, 1, 0.36, 1] as const;

export function Process() {
  return (
    <Section id="process">
      <SectionHeading
        eyebrow={processContent.eyebrow}
        heading={processContent.heading}
        subheading={processContent.subheading}
      />

      <div className="relative mt-14">
        {/* Connecting line on large screens */}
        <div
          aria-hidden
          className="absolute left-0 right-0 top-[2.75rem] hidden h-px bg-gradient-to-r from-transparent via-white/10 to-transparent lg:block"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, ease, delay: (i % 3) * 0.08 }}
                className="relative"
              >
                <div className="ring-gradient group h-full rounded-3xl glass p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <div className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.2),rgba(139,92,246,0.2))] text-accent-blue ring-1 ring-white/10">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-4xl font-bold tracking-tight text-white/[0.06] transition-colors duration-300 group-hover:text-white/[0.12]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
