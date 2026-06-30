import type { LucideIcon } from "lucide-react";

/** A single project case study shown in Featured Work. */
export interface Project {
  slug: string;
  title: string;
  tagline: string;
  /** Short label shown on the card, e.g. "Enterprise Mobile". */
  category: string;
  /** Accent gradient key used for the hero placeholder. */
  accent: "blue" | "purple" | "cyan";
  overview: string;
  challenges: string[];
  solution: string;
  features: string[];
  /** Tech badges shown on the card and in the case-study modal. */
  technology: string[];
  businessImpact: string[];
  /** Optional headline metric pulled out onto the card. */
  metric?: { value: string; label: string };
}

/** A service offering card. */
export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  /** A few representative deliverables / sub-capabilities. */
  points: string[];
}

/** A grouped collection of skills/technologies. */
export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

/** A role on the experience timeline. */
export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
}

/** A single step in the development-process timeline. */
export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

/** A headline statistic in the "Why work with me" band. */
export interface Stat {
  value: string;
  label: string;
  description: string;
  icon: LucideIcon;
}

/** A reason / value proposition card. */
export interface ValueProp {
  title: string;
  description: string;
  icon: LucideIcon;
}

/** Education entry. */
export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
}

/** Certification entry. */
export interface CertificationItem {
  title: string;
  issuer: string;
  issued: string;
}
