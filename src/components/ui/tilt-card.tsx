"use client";

import * as React from "react";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { usePointerFine } from "@/hooks/use-pointer-fine";
import { cn } from "@/lib/utils";

/**
 * Interactive surface with a subtle 3D tilt toward the cursor and a soft
 * spotlight that tracks the pointer. Falls back to a plain surface on touch
 * or reduced-motion. Cosmetic only — keyboard/touch users get a flat card.
 */
export function TiltCard({
  children,
  className,
  max = 6,
}: {
  children: React.ReactNode;
  className?: string;
  /** Max tilt in degrees. */
  max?: number;
}) {
  const fine = usePointerFine();
  const reduce = useReducedMotion();
  const enabled = fine && !reduce;

  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), {
    stiffness: 200,
    damping: 20,
  });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), {
    stiffness: 200,
    damping: 20,
  });

  const [spot, setSpot] = useState({ x: 50, y: 0, on: false });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    px.set(x);
    py.set(y);
    setSpot({ x: x * 100, y: y * 100, on: true });
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    setSpot((s) => ({ ...s, on: false }));
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={enabled ? onMove : undefined}
      onMouseLeave={enabled ? onLeave : undefined}
      style={
        enabled
          ? { rotateX: rx, rotateY: ry, transformPerspective: 900 }
          : undefined
      }
      className={cn(
        "group/tilt relative [transform-style:preserve-3d]",
        className
      )}
    >
      {/* Spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
        style={{
          opacity: spot.on ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, hsl(var(--accent) / 0.1), transparent 55%)`,
        }}
      />
      {children}
    </motion.div>
  );
}
