"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePointerFine } from "@/hooks/use-pointer-fine";

/**
 * Subtle two-part cursor: a precise dot that tracks the pointer exactly and a
 * soft ring that trails behind with spring physics, expanding over links and
 * buttons. Desktop pointers only; hidden entirely on touch devices and under
 * reduced-motion (we simply don't hide the native cursor there).
 */
export function CustomCursor() {
  const fine = usePointerFine();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.4 });

  const [active, setActive] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!fine) return;

    document.documentElement.classList.add("cursor-none-on-fine");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);

      const target = e.target as HTMLElement | null;
      const interactive = !!target?.closest(
        'a, button, [role="button"], input, textarea, select, label, [data-cursor="hover"]'
      );
      setActive(interactive);
    };

    const leave = () => setHidden(true);

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);

    return () => {
      document.documentElement.classList.remove("cursor-none-on-fine");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100]"
      style={{ opacity: hidden ? 0 : 1, transition: "opacity 0.2s ease" }}
    >
      {/* Trailing ring */}
      <motion.div
        className="absolute -ml-4 -mt-4 h-8 w-8 rounded-full border border-accent-purple/60"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: active ? 1.8 : 1,
          borderColor: active
            ? "rgba(34,211,238,0.7)"
            : "rgba(139,92,246,0.6)",
          backgroundColor: active
            ? "rgba(139,92,246,0.08)"
            : "rgba(139,92,246,0)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      />
      {/* Precise dot */}
      <motion.div
        className="absolute -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-foreground"
        style={{ x, y }}
        animate={{ scale: active ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
