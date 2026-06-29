"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/constants/site";

const initials = siteConfig.name
  .split(" ")
  .map((w) => w[0])
  .join("");

/**
 * Brief, elegant loading overlay shown on first paint. Locks scroll while
 * visible, then fades out. Under reduced motion it dismisses immediately.
 */
export function PageLoader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("is-loading");

    const duration = reduce ? 0 : 1100;
    const timer = window.setTimeout(() => setDone(true), duration);

    return () => {
      window.clearTimeout(timer);
      root.classList.remove("is-loading");
    };
  }, [reduce]);

  useEffect(() => {
    if (done) document.documentElement.classList.remove("is-loading");
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              className="relative grid h-20 w-20 place-items-center rounded-2xl glass-strong"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-2xl font-semibold text-gradient">
                {initials}
              </span>
              {!reduce && (
                <motion.span
                  className="absolute inset-0 rounded-2xl border border-accent-purple/40"
                  animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.08, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </motion.div>

            {!reduce && (
              <motion.div className="h-[3px] w-32 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full w-1/2 rounded-full bg-[linear-gradient(90deg,#3b82f6,#8b5cf6,#22d3ee)]"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
