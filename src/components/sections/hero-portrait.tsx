"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/constants/site";

const initials = siteConfig.name
  .split(" ")
  .map((w) => w[0])
  .join("");

/**
 * Hero portrait.
 *
 * ── TO ADD YOUR REAL PHOTO ──────────────────────────────────────────────
 * Drop a square image at `public/portrait.jpg` (or .png/.webp), then replace
 * the inner monogram block below with:
 *
 *   import Image from "next/image";
 *   <Image src="/portrait.jpg" alt="Akash Chauhan" fill priority
 *          sizes="(max-width: 1024px) 80vw, 420px"
 *          className="object-cover" />
 *
 * The framing, glow, and floating accents will continue to work unchanged.
 * ────────────────────────────────────────────────────────────────────────
 */
export function HeroPortrait() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      {/* Glow behind the frame */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_30%,rgba(139,92,246,0.28),rgba(59,130,246,0.12)_45%,transparent_70%)] blur-2xl"
      />

      {/* Frame */}
      <div className="relative aspect-square overflow-hidden rounded-[2rem] glass-strong p-2 shadow-soft">
        <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-[1.6rem] bg-[radial-gradient(circle_at_30%_20%,#141a30,#070b16)]">
          {/* Faint grid inside the frame */}
          <div className="absolute inset-0 bg-grid-faint bg-[size:32px_32px] opacity-50" />

          {/* Monogram placeholder (replace with <Image/> — see file header) */}
          <div className="relative flex flex-col items-center gap-3">
            <div className="grid h-28 w-28 place-items-center rounded-3xl bg-[linear-gradient(135deg,#3b82f6,#8b5cf6_60%,#22d3ee)] text-4xl font-bold text-white shadow-glow">
              {initials}
            </div>
            <span className="text-sm font-medium text-foreground/80">
              {siteConfig.name}
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-muted">
              {siteConfig.role}
            </span>
          </div>

          {/* Sheen sweep */}
          {!reduce && (
            <motion.div
              aria-hidden
              className="absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
              animate={{ left: ["-50%", "150%"] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                repeatDelay: 3,
                ease: "easeInOut",
              }}
            />
          )}
        </div>
      </div>

      {/* Floating accent chips */}
      <FloatingChip
        className="-left-5 top-10"
        delay={0}
        reduce={!!reduce}
        label="React Native"
      />
      <FloatingChip
        className="-right-4 top-1/3"
        delay={0.6}
        reduce={!!reduce}
        label=".NET Core"
      />
      <FloatingChip
        className="bottom-8 -left-3"
        delay={1.2}
        reduce={!!reduce}
        label="SQL Server"
      />
    </div>
  );
}

function FloatingChip({
  label,
  className,
  delay,
  reduce,
}: {
  label: string;
  className: string;
  delay: number;
  reduce: boolean;
}) {
  return (
    <motion.div
      className={`absolute hidden rounded-full glass-strong px-3 py-1.5 text-xs font-medium text-foreground shadow-soft sm:block ${className}`}
      animate={reduce ? {} : { y: [0, -8, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <span className="bg-clip-text text-transparent bg-[linear-gradient(100deg,#60a5fa,#a78bfa)]">
        {label}
      </span>
    </motion.div>
  );
}
