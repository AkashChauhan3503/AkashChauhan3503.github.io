"use client";

import { useEffect, useState } from "react";

/**
 * True when the primary pointer is fine (mouse/trackpad) with hover support.
 * Gates desktop-only effects (magnetic, tilt) so they never fire on touch.
 */
export function usePointerFine(): boolean {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setFine(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return fine;
}
