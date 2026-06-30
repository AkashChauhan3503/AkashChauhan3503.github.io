/**
 * Central site configuration — single source of truth for identity, URLs,
 * SEO defaults and contact endpoints. Edit values here rather than in components.
 */

export const siteConfig = {
  name: "Akash Chauhan",
  shortName: "Akash Chauhan",
  role: "Software Engineer",
  headline:
    "Software Engineer specializing in scalable full-stack web applications, mobile development, secure APIs, and enterprise software solutions.",
  description:
    "Akash Chauhan is a Mumbai-based software engineer building scalable full-stack web applications, mobile apps, secure APIs, and enterprise systems used by thousands of users. Available for freelance, contract, remote, and full-time work.",
  location: "Mumbai, Maharashtra, India",

  // Public site URL (used for canonical URLs, sitemap, Open Graph).
  // This is a GitHub Pages user site served at the domain root.
  url: "https://akashchauhan3503.github.io",

  email: "akashchauhan3503@gmail.com",

  social: {
    github: "https://github.com/AkashChauhan3503",
    githubUsername: "AkashChauhan3503",
    linkedin: "https://linkedin.com/in/chauhan-akash-2240b2256",
  },

  /**
   * Formspree form endpoint for the contact form.
   * Create a free form at https://formspree.io and paste your endpoint here,
   * e.g. "https://formspree.io/f/abcdwxyz". Until then the form falls back to
   * opening the visitor's email client.
   */
  formspreeEndpoint: "",

  ogImage: "/og.png",
  // Light-first brand; matches --background (warm paper) in light mode.
  themeColor: "#fbf9f4",
} as const;

export type SiteConfig = typeof siteConfig;
