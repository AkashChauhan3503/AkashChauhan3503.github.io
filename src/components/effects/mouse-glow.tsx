"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePointerFine } from "@/hooks/use-pointer-fine";

/**
 * Ambient radial glow that softly follows the pointer, giving the dark
 * background a sense of depth and life. Fixed, behind content, desktop only.
 */
export function MouseGlow() {
  const fine = usePointerFine();
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 60, damping: 20, mass: 0.6 });

  useEffect(() => {
    if (!fine) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [fine, x, y]);

  if (!fine) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed -z-10 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.5] blur-3xl"
      style={{
        left: sx,
        top: sy,
        background:
          "radial-gradient(circle, rgba(59,130,246,0.16), rgba(139,92,246,0.10) 40%, transparent 70%)",
      }}
    />
  );
}
