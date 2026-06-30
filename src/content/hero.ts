/** Hero section copy and call-to-action configuration. */

export const heroContent = {
  availabilityLabel: "Available for new work",
  /** A single, confident headline — no gimmicks. */
  headline: "I build scalable software that businesses depend on.",
  subheadline:
    "I'm Akash Chauhan, a software engineer in Mumbai. For three years I've shipped enterprise web apps, mobile products, and secure APIs — turning complex requirements into systems thousands of people rely on every day.",
  primaryCta: { label: "Start a project", href: "#contact" },
  secondaryCta: { label: "See selected work", href: "#work" },
  /** Proof points rendered as a small inline stat row. */
  highlights: [
    { value: "3+", label: "Years building production software" },
    { value: "6+", label: "Enterprise apps shipped" },
    { value: "15+", label: "Third-party integrations" },
  ],
  /** A quiet marquee of core technologies under the hero. */
  stack: [
    ".NET Core",
    "C#",
    "React Native",
    "TypeScript",
    "SQL Server",
    "REST APIs",
    "ASP.NET Core",
    "OAuth2",
    "Expo",
    "Entity Framework",
  ],
} as const;
