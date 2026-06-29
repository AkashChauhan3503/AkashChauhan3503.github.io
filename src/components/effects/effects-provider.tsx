"use client";

import { CustomCursor } from "./custom-cursor";
import { MouseGlow } from "./mouse-glow";
import { ScrollProgress } from "./scroll-progress";
import { PageLoader } from "./page-loader";

/**
 * Aggregates all global client-side effects so the root layout can remain a
 * server component and import a single client boundary.
 */
export function EffectsProvider() {
  return (
    <>
      <PageLoader />
      <ScrollProgress />
      <MouseGlow />
      <CustomCursor />
    </>
  );
}
