import type { Config } from "tailwindcss";

/** HSL token helper so `bg-background/60` opacity modifiers keep working. */
const hsl = (v: string) => `hsl(var(${v}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/content/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1120px",
      },
    },
    extend: {
      colors: {
        background: hsl("--background"),
        surface: hsl("--surface"),
        "surface-2": hsl("--surface-2"),
        foreground: hsl("--foreground"),
        muted: hsl("--muted"),
        "muted-2": hsl("--muted-2"),
        border: hsl("--border"),
        "border-strong": hsl("--border-strong"),
        accent: {
          DEFAULT: hsl("--accent"),
          foreground: hsl("--accent-foreground"),
          soft: hsl("--accent-soft"),
        },
        ring: hsl("--ring"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      fontSize: {
        // Display sizes are tuned for the Instrument Serif headline voice —
        // large and confident with tight tracking and snug leading.
        "display": ["clamp(2.75rem, 7vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "h1": ["clamp(2.5rem, 5.5vw, 4.25rem)", { lineHeight: "1.0", letterSpacing: "-0.02em" }],
        "h2": ["clamp(2rem, 3.6vw, 3rem)", { lineHeight: "1.04", letterSpacing: "-0.015em" }],
        "h3": ["1.5rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
      },
      maxWidth: {
        prose: "68ch",
      },
      borderRadius: {
        lg: "0.625rem",
        xl: "0.875rem",
        "2xl": "1.125rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.22,1,0.36,1) forwards",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
