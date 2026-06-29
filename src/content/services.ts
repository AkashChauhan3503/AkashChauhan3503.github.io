import {
  Globe,
  Smartphone,
  Webhook,
  Server,
  Database,
  PlugZap,
  RefreshCw,
  Gauge,
  Bug,
  GitPullRequestArrow,
  Lightbulb,
} from "lucide-react";
import type { Service } from "@/types";

export const servicesContent = {
  eyebrow: "Services",
  heading: "How I can help you ship.",
  subheading:
    "End-to-end engineering — or a focused intervention exactly where you need it. Every engagement is built around your outcomes.",
} as const;

export const services: Service[] = [
  {
    title: "Enterprise Web Development",
    description:
      "Robust, scalable web applications built on .NET and modern web standards — engineered for real business workloads.",
    icon: Globe,
    points: ["ASP.NET Core & MVC", "Scalable architecture", "Secure by design"],
  },
  {
    title: "Mobile App Development",
    description:
      "Cross-platform mobile apps with React Native & Expo that feel native on iOS and Android from a single codebase.",
    icon: Smartphone,
    points: ["React Native + Expo", "OAuth2 auth", "Real-time data"],
  },
  {
    title: "REST API Development",
    description:
      "Clean, well-documented REST APIs that are secure, versioned, and a pleasure for other developers to consume.",
    icon: Webhook,
    points: ["RESTful design", "JWT / OAuth2", "Clear documentation"],
  },
  {
    title: "Backend Development",
    description:
      "Reliable server-side systems and business logic with clean architecture that scales as your product grows.",
    icon: Server,
    points: [".NET Core", "Clean architecture", "Maintainable code"],
  },
  {
    title: "Database Design",
    description:
      "Well-structured SQL Server schemas, efficient queries, and data models designed for integrity and speed.",
    icon: Database,
    points: ["SQL Server", "Schema design", "Data integrity"],
  },
  {
    title: "Third-party API Integration",
    description:
      "Dependable integrations with payments, KYC, banking, SMS, and verification providers — handled securely.",
    icon: PlugZap,
    points: ["Payments & KYC", "Banking & SMS", "Secure handling"],
  },
  {
    title: "Application Modernization",
    description:
      "Upgrade and refactor legacy applications into maintainable, modern systems without disrupting the business.",
    icon: RefreshCw,
    points: ["Legacy refactoring", "Framework upgrades", "Zero-drama migration"],
  },
  {
    title: "Performance Optimization",
    description:
      "Find and fix the bottlenecks — from slow queries to heavy payloads — so your application feels instant.",
    icon: Gauge,
    points: ["Query tuning", "Indexing strategy", "Faster responses"],
  },
  {
    title: "Bug Fixing & Production Support",
    description:
      "Systematic debugging and root-cause analysis to resolve production issues and keep your systems stable.",
    icon: Bug,
    points: ["Root-cause analysis", "Production firefighting", "Lasting fixes"],
  },
  {
    title: "Code Review",
    description:
      "Thorough, constructive code reviews that catch issues early and raise the quality bar across your team.",
    icon: GitPullRequestArrow,
    points: ["Quality & security", "Best practices", "Knowledge sharing"],
  },
  {
    title: "Technical Consultation",
    description:
      "Pragmatic guidance on architecture, technology choices, and engineering decisions — grounded in real delivery.",
    icon: Lightbulb,
    points: ["Architecture advice", "Tech selection", "Pragmatic trade-offs"],
  },
];
