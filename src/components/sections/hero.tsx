"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Sparkles } from "lucide-react";
import { heroContent } from "@/content/hero";
import { siteConfig } from "@/constants/site";
import { LinkButton } from "@/components/ui/link-button";
import { Magnetic } from "@/components/ui/magnetic";
import { RotatingText } from "@/components/ui/rotating-text";
import { HeroPortrait } from "./hero-portrait";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.2 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center pt-28 pb-20 lg:pt-32"
    >
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Left: copy */}
          <motion.div variants={container} initial="hidden" animate="visible">
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {heroContent.availabilityLabel}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 text-balance text-display font-semibold tracking-tight text-foreground"
            >
              {heroContent.headline.lead}{" "}
              <RotatingText words={heroContent.headline.rotating} />{" "}
              {heroContent.headline.trail}
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {heroContent.subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <LinkButton href={heroContent.primaryCta.href} variant="accent" size="lg">
                  <Sparkles className="h-4 w-4" />
                  {heroContent.primaryCta.label}
                </LinkButton>
              </Magnetic>
              <LinkButton
                href={heroContent.secondaryCta.href}
                variant="outline"
                size="lg"
              >
                {heroContent.secondaryCta.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </LinkButton>

              {/* Social icon links */}
              <div className="ml-1 flex items-center gap-2">
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="grid h-11 w-11 place-items-center rounded-full glass text-muted transition-all hover:-translate-y-0.5 hover:text-foreground"
                >
                  <Github className="h-4.5 w-4.5" />
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="grid h-11 w-11 place-items-center rounded-full glass text-muted transition-all hover:-translate-y-0.5 hover:text-foreground"
                >
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
              </div>
            </motion.div>

            {/* Proof points */}
            <motion.dl
              variants={item}
              className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/[0.06] pt-7"
            >
              {heroContent.highlights.map((h) => (
                <div key={h.label}>
                  <dt className="text-2xl font-semibold tracking-tight text-foreground">
                    {h.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-muted">
                    {h.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Right: portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 0.35 }}
            className="order-first lg:order-last"
          >
            <HeroPortrait />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      {!reduce && (
        <motion.a
          href="#about"
          aria-label="Scroll to about"
          className="absolute inset-x-0 bottom-6 mx-auto hidden w-fit lg:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <span className="flex h-9 w-6 items-start justify-center rounded-full border border-white/15 p-1.5">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-foreground/70"
              animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.a>
      )}
    </section>
  );
}
