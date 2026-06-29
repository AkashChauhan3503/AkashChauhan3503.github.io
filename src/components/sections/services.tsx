"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { servicesContent, services } from "@/content/services";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { LinkButton } from "@/components/ui/link-button";

const ease = [0.22, 1, 0.36, 1] as const;

export function Services() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow={servicesContent.eyebrow}
        heading={servicesContent.heading}
        subheading={servicesContent.subheading}
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease, delay: (i % 3) * 0.07 }}
            >
              <SpotlightCard
                className="h-full p-6"
                glowColor="rgba(59,130,246,0.14)"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[linear-gradient(135deg,rgba(59,130,246,0.18),rgba(139,92,246,0.18))] text-accent-blue ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5.5 w-5.5" />
                </div>

                <h3 className="mt-5 text-base font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
                  {service.points.map((p) => (
                    <li
                      key={p}
                      className="inline-flex items-center gap-1.5 text-xs text-muted/90"
                    >
                      <span className="h-1 w-1 rounded-full bg-accent-cyan" />
                      {p}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      {/* CTA band */}
      <ServiceCTA />
    </Section>
  );
}

function ServiceCTA() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease }}
      className="ring-gradient relative mt-8 overflow-hidden rounded-3xl glass-strong p-8 text-center sm:p-10"
    >
      {!reduce && (
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-60"
          style={{
            background:
              "radial-gradient(600px circle at 50% 0%, rgba(139,92,246,0.18), transparent 60%)",
          }}
        />
      )}
      <h3 className="text-balance text-xl font-semibold text-foreground sm:text-2xl">
        Not sure exactly what you need? Let&apos;s figure it out together.
      </h3>
      <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">
        Tell me about your product or problem, and I&apos;ll recommend the most
        effective way forward — no obligation.
      </p>
      <div className="mt-6 flex justify-center">
        <LinkButton href="#contact" variant="accent" size="lg">
          Start a conversation
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </LinkButton>
      </div>
    </motion.div>
  );
}
