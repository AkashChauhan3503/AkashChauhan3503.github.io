"use client";

import { useReducedMotion } from "framer-motion";

/**
 * Animated aurora backdrop — soft, slowly drifting color blobs behind hero
 * content. GPU-friendly (animates transform/opacity via CSS keyframes only),
 * theme-aware through the accent token, and static under reduced-motion.
 * Decorative and inert.
 */
export function AuroraBackground({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      {/* Blobs */}
      <div
        className={`absolute -left-[10%] -top-[20%] h-[55vh] w-[55vh] rounded-full blur-[100px] ${
          reduce ? "" : "animate-aurora-1"
        }`}
        style={{ background: "hsl(var(--accent) / 0.22)" }}
      />
      <div
        className={`absolute right-[-5%] top-[5%] h-[45vh] w-[45vh] rounded-full blur-[110px] ${
          reduce ? "" : "animate-aurora-2"
        }`}
        style={{ background: "hsl(var(--accent-2, var(--accent)) / 0.16)" }}
      />
      <div
        className={`absolute bottom-[-15%] left-[30%] h-[50vh] w-[50vh] rounded-full blur-[120px] ${
          reduce ? "" : "animate-aurora-3"
        }`}
        style={{ background: "hsl(var(--accent) / 0.1)" }}
      />

      {/* Hairline grid + edge fade for structure over the soft blobs. */}
      <div className="absolute inset-0 bg-dots opacity-[0.5] [mask-image:radial-gradient(120%_80%_at_60%_0%,#000_5%,transparent_70%)]" />
    </div>
  );
}
