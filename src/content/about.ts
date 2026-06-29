import {
  ShieldCheck,
  Gauge,
  Layers,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { CertificationItem, EducationItem } from "@/types";

export const aboutContent = {
  eyebrow: "About",
  heading: "I build software that businesses can rely on.",
  /** Professional story — rewritten from the brief. */
  paragraphs: [
    "I'm a software engineer with more than three years of experience designing and shipping enterprise web applications, mobile products, and backend systems. My work spans the full stack — from intuitive interfaces to the secure APIs and databases that power them.",
    "I specialize in turning ambiguous, high-stakes requirements into scalable architecture: integrating third-party services, optimizing databases under real load, hardening applications against security risks, and resolving production issues at their root cause. The result is software used confidently by thousands of people.",
    "I care about craft. I write maintainable code grounded in clean architecture and modern engineering practices, because I believe great software should be reliable, secure, fast, and easy to evolve long after launch.",
  ],
  values: [
    {
      title: "Reliability first",
      description:
        "Systems designed to stay up, recover gracefully, and behave predictably under real-world load.",
      icon: ShieldCheck,
    },
    {
      title: "Performance that's felt",
      description:
        "Optimized queries, lean payloads, and responsive interfaces that respect the user's time.",
      icon: Gauge,
    },
    {
      title: "Clean architecture",
      description:
        "Maintainable, well-structured code that teams can extend without fear of regression.",
      icon: Layers,
    },
    {
      title: "End-to-end ownership",
      description:
        "From discovery to deployment, I take responsibility for outcomes — not just tickets.",
      icon: Workflow,
    },
  ] satisfies { title: string; description: string; icon: LucideIcon }[],
} as const;

export const education: EducationItem[] = [
  {
    institution: "University of Mumbai",
    degree: "Bachelor of Science",
    field: "Information Technology",
    period: "2019 – 2022",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "AI Tools Workshop",
    issuer: "Be10x",
    issued: "Issued December 2025",
  },
];
