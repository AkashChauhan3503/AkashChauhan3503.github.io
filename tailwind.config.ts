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
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      fontSize: {
        // Tuned for the Space Grotesk display voice — bold, tight tracking.
        "display": ["clamp(2.5rem, 6.5vw, 5.5rem)", { lineHeight: "1.0", letterSpacing: "-0.03em" }],
        "h1": ["clamp(2.25rem, 5vw, 4rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "h2": ["clamp(1.875rem, 3.4vw, 2.75rem)", { lineHeight: "1.06", letterSpacing: "-0.025em" }],
        "h3": ["1.5rem", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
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
        "aurora-1": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(8%, 6%) scale(1.15)" },
        },
        "aurora-2": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-7%, 8%) scale(1.1)" },
        },
        "aurora-3": {
          "0%, 100%": { transform: "translate(0, 0) scale(1.05)" },
          "50%": { transform: "translate(6%, -8%) scale(0.95)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.22,1,0.36,1) forwards",
        marquee: "marquee 32s linear infinite",
        "aurora-1": "aurora-1 18s ease-in-out infinite",
        "aurora-2": "aurora-2 22s ease-in-out infinite",
        "aurora-3": "aurora-3 26s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
