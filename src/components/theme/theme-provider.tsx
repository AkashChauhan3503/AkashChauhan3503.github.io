"use client";

import * as React from "react";
import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const THEME_STORAGE_KEY = "theme";

/** Applies the theme class to <html> and keeps the meta theme-color in sync. */
function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(theme);
  root.style.colorScheme = theme;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    // Match the CSS --background for each theme (warm paper / true black).
    meta.setAttribute("content", theme === "dark" ? "#100f0e" : "#fbf9f4");
  }
}

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  // The inline pre-paint script already resolved this onto <html>; read it back.
  if (document.documentElement.classList.contains("dark")) return "dark";
  return "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    setThemeState(getInitialTheme());
  }, []);

  const setTheme = (next: Theme) => {
    // Briefly enable color transitions so the swap feels intentional.
    const root = document.documentElement;
    root.classList.add("theme-transition");
    applyTheme(next);
    setThemeState(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* ignore storage failures (private mode, etc.) */
    }
    window.setTimeout(() => root.classList.remove("theme-transition"), 320);
  };

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

/**
 * Inline script injected into <head> to set the theme BEFORE first paint,
 * eliminating the flash of the wrong theme on a static site. Honours a saved
 * choice, else the OS preference, else light.
 */
export const themeInitScript = `
(function() {
  try {
    var key = "${THEME_STORAGE_KEY}";
    var saved = localStorage.getItem(key);
    var theme = saved === "light" || saved === "dark"
      ? saved
      : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    root.style.colorScheme = theme;
  } catch (e) {}
})();
`;
