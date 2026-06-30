"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { heroContent } from "@/content/hero";
import { siteConfig } from "@/constants/site";
import { LinkButton } from "@/components/ui/link-button";

const ease = [0.22, 1, 0.36, 1] as const;

const initials = siteConfig.name
  .split(" ")
  .map((w) => w[0])
  .join("");

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduce ? 0 : 0.07, delayChildren: 0.1 },
    },
  };
  const rise = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  };

  return (
    <section id="hero" className="grain relative overflow-hidden">
      {/* Atmosphere: dotted field fading from the top, framed by hairlines. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-dots opacity-[0.55] [mask-image:radial-gradient(120%_80%_at_70%_0%,#000_10%,transparent_70%)]"
      />

      <div className="container relative z-10 pb-20 pt-32 md:pt-44 lg:pb-28">
        <motion.div variants={container} initial="hidden" animate="visible">
          {/* Kicker row */}
          <motion.div
            variants={rise}
            className="flex items-center gap-3 border-b border-border pb-5"
          >
            <span className="inline-flex items-center gap-2 label">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {heroContent.availabilityLabel}
            </span>
            <span className="ml-auto hidden label sm:inline">
              Mumbai, IN · UTC+5:30
            </span>
          </motion.div>

          {/* Oversized serif headline */}
          <h1 className="mt-10 max-w-[14ch] font-display text-display text-balance text-foreground">
            <motion.span variants={rise} className="block">
              I build software
            </motion.span>
            <motion.span variants={rise} className="block">
              that businesses
            </motion.span>
            <motion.span variants={rise} className="block">
              <span className="italic text-accent">depend</span> on.
            </motion.span>
          </h1>

          {/* Lede + actions in an asymmetric two-column footer */}
          <div className="mt-12 grid gap-8 border-t border-border pt-8 md:grid-cols-[1.2fr_1fr] md:gap-16">
            <motion.p
              variants={rise}
              className="max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
            >
              {heroContent.subheadline}
            </motion.p>

            <motion.div variants={rise} className="flex flex-col gap-6 md:items-end">
              <div className="flex flex-wrap gap-3">
                <LinkButton href={heroContent.primaryCta.href} variant="primary" size="lg">
                  {heroContent.primaryCta.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </LinkButton>
                <LinkButton href={heroContent.secondaryCta.href} variant="secondary" size="lg">
                  {heroContent.secondaryCta.label}
                </LinkButton>
              </div>

              {/* Proof figures — serif numerals, tabular */}
              <dl className="flex gap-8">
                {heroContent.highlights.map((h) => (
                  <div key={h.label} className="text-right">
                    <dt className="font-display text-3xl text-foreground tnum">
                      {h.value}
                    </dt>
                    <dd className="mt-1 max-w-[12ch] text-xs leading-snug text-muted">
                      {h.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>

          {/* Signature line + identity link */}
          <motion.div
            variants={rise}
            className="mt-10 flex flex-wrap items-center justify-between gap-4"
          >
            <p className="font-display text-lg italic text-muted">
              — {siteConfig.name}, {siteConfig.role}
            </p>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full border border-border-strong font-mono text-xs text-foreground">
                {initials}
              </span>
              Connect on LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Tech marquee */}
      <TechMarquee />
    </section>
  );
}

function TechMarquee() {
  const reduce = useReducedMotion();
  const items = heroContent.stack;

  // One readable list; under motion we add a second, aria-hidden copy so the
  // loop is seamless without screen readers announcing it twice.
  const Row = ({ hidden = false }: { hidden?: boolean }) => (
    <ul
      aria-hidden={hidden || undefined}
      className={
        reduce
          ? "flex flex-wrap gap-x-10 gap-y-2 px-4"
          : "flex shrink-0 items-center gap-10 pr-10"
      }
    >
      {items.map((tech, i) => (
        <li
          key={`${tech}-${i}`}
          className="flex items-center gap-10 whitespace-nowrap font-mono text-sm text-muted"
        >
          {tech}
          <span aria-hidden className="text-border-strong">
            ·
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative border-y border-border bg-surface/50 py-3.5">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent"
      />
      <div className="flex overflow-hidden">
        {reduce ? (
          <Row />
        ) : (
          <div className="flex shrink-0 animate-marquee">
            <Row />
            <Row hidden />
          </div>
        )}
      </div>
    </div>
  );
}
