"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Cycles through words with a vertical flip animation. Under reduced motion it
 * shows the first word statically. The widest word reserves layout width so
 * surrounding text doesn't jump.
 */
export function RotatingText({
  words,
  interval = 2400,
  className,
}: {
  words: readonly string[];
  interval?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce || words.length <= 1) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      interval
    );
    return () => window.clearInterval(id);
  }, [reduce, words.length, interval]);

  const widest = words.reduce((a, b) => (a.length >= b.length ? a : b), "");

  return (
    <span className={`relative inline-grid align-bottom ${className ?? ""}`}>
      {/* Invisible sizer keeps width stable */}
      <span aria-hidden className="invisible col-start-1 row-start-1 whitespace-nowrap">
        {widest}
      </span>
      <span className="col-start-1 row-start-1 overflow-hidden whitespace-nowrap">
        {reduce ? (
          <span className="text-gradient">{words[0]}</span>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={index}
              className="inline-block text-gradient"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {words[index]}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </span>
  );
}
