"use client";

import { useEffect, useState } from "react";

/**
 * True when the primary pointer is "fine" (mouse/trackpad) AND the device
 * isn't touch-primary. Used to gate desktop-only effects like the custom
 * cursor and mouse glow so they never interfere with touch devices.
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
