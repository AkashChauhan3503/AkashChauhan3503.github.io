/** Hero section copy and call-to-action configuration. */

export const heroContent = {
  availabilityLabel: "Available for new projects",
  /** Words rendered before/after the animated/gradient headline word. */
  headline: {
    lead: "Engineering software that",
    rotating: ["scales", "performs", "ships", "endures"],
    trail: "for the people who depend on it.",
  },
  subheadline:
    "I'm Akash Chauhan — a software engineer building scalable full-stack web apps, mobile products, and secure APIs. I turn complex requirements into reliable systems that thousands of users trust every day.",
  primaryCta: { label: "Hire me", href: "#contact" },
  secondaryCta: { label: "View my work", href: "#work" },
  /** Compact proof points rendered under the hero CTAs. */
  highlights: [
    { value: "3+ yrs", label: "Engineering experience" },
    { value: "6+", label: "Production apps shipped" },
    { value: "15+", label: "API integrations" },
  ],
} as const;
