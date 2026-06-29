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

/* ----------------------------- GitHub API types ---------------------------- */

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  fork: boolean;
  archived: boolean;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
}

export interface LanguageStat {
  name: string;
  count: number;
  percentage: number;
}

export interface GitHubData {
  user: GitHubUser;
  repos: GitHubRepo[];
  totalStars: number;
  languages: LanguageStat[];
}
