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
    visible: { transition: { staggerChildren: reduce ? 0 : 0.08, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
  };

  return (
    <section id="hero" className="relative overflow-hidden">
      {/* faint dotted backdrop, faded out */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-dots opacity-50 [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_75%)]"
      />

      <div className="container grid items-center gap-14 pb-16 pt-32 md:pt-40 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10 lg:pb-24">
        {/* Left column */}
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              {heroContent.availabilityLabel}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 max-w-[16ch] text-balance text-h1 font-semibold tracking-tight text-foreground"
          >
            I build <span className="text-accent">scalable software</span> that
            businesses depend on.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted"
          >
            {heroContent.subheadline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <LinkButton href={heroContent.primaryCta.href} variant="primary" size="lg">
              {heroContent.primaryCta.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </LinkButton>
            <LinkButton href={heroContent.secondaryCta.href} variant="secondary" size="lg">
              {heroContent.secondaryCta.label}
            </LinkButton>
          </motion.div>

          {/* Proof row */}
          <motion.dl
            variants={item}
            className="mt-12 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border"
          >
            {heroContent.highlights.map((h) => (
              <div key={h.label} className="bg-background p-4">
                <dt className="font-mono text-2xl font-medium text-foreground">
                  {h.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted">{h.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Right column — identity card */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.2 }}
          className="lg:justify-self-end"
        >
          <IdentityCard />
        </motion.div>
      </div>

      {/* Quiet tech marquee */}
      <TechMarquee />
    </section>
  );
}

/**
 * Identity card — a clean, framed monogram with metadata.
 *
 * TO USE A REAL PHOTO: drop a square image at `public/portrait.jpg` and
 * replace the monogram block below with a `next/image` (fill, object-cover).
 */
function IdentityCard() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-surface">
      {/* portrait area */}
      <div className="relative aspect-[4/5] border-b border-border bg-surface-2">
        <div aria-hidden className="absolute inset-0 bg-dots opacity-60" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="grid h-24 w-24 place-items-center rounded-2xl border border-border-strong bg-background text-3xl font-semibold tracking-tight text-foreground">
            {initials}
          </div>
        </div>
        <span className="absolute left-3 top-3 font-mono text-[11px] text-muted">
          {siteConfig.social.githubUsername}
        </span>
      </div>

      {/* meta */}
      <dl className="divide-y divide-border text-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <dt className="font-mono text-xs text-muted">Name</dt>
          <dd className="font-medium text-foreground">{siteConfig.name}</dd>
        </div>
        <div className="flex items-center justify-between px-4 py-3">
          <dt className="font-mono text-xs text-muted">Role</dt>
          <dd className="font-medium text-foreground">{siteConfig.role}</dd>
        </div>
        <div className="flex items-center justify-between px-4 py-3">
          <dt className="font-mono text-xs text-muted">Based in</dt>
          <dd className="font-medium text-foreground">Mumbai, IN</dd>
        </div>
        <a
          href={siteConfig.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between px-4 py-3 transition-colors hover:bg-surface-2"
        >
          <dt className="font-mono text-xs text-muted">LinkedIn</dt>
          <dd className="inline-flex items-center gap-1 font-medium text-foreground">
            Connect
            <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-colors group-hover:text-foreground" />
          </dd>
        </a>
      </dl>
    </div>
  );
}

function TechMarquee() {
  const reduce = useReducedMotion();
  const items = heroContent.stack;
  // Duplicate the list so the loop is seamless.
  const doubled = [...items, ...items];

  return (
    <div className="relative border-y border-border py-4">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent"
      />
      <div className="flex overflow-hidden">
        <div
          className={
            reduce
              ? "flex flex-wrap gap-x-8 gap-y-2 px-4"
              : "flex shrink-0 animate-marquee gap-8 pr-8"
          }
        >
          {(reduce ? items : doubled).map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="whitespace-nowrap font-mono text-sm text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
