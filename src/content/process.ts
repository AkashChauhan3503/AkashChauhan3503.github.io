import {
  Search,
  ClipboardList,
  Network,
  Code2,
  TestTube2,
  Rocket,
} from "lucide-react";
import type { ProcessStep } from "@/types";

export const processContent = {
  eyebrow: "How I work",
  heading: "A process built for predictable delivery.",
  subheading:
    "A clear, six-step workflow that keeps projects on track — from first conversation to confident launch.",
} as const;

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "I start by understanding your goals, users, and constraints — so we build the right thing, not just any thing.",
    icon: Search,
  },
  {
    number: "02",
    title: "Planning",
    description:
      "We define scope, milestones, and success criteria, turning ambiguity into a clear, agreed roadmap.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Architecture",
    description:
      "I design a scalable, secure architecture and data model — the foundation that keeps the product maintainable.",
    icon: Network,
  },
  {
    number: "04",
    title: "Development",
    description:
      "I build in clean, reviewable increments with modern practices, sharing progress so there are no surprises.",
    icon: Code2,
  },
  {
    number: "05",
    title: "Testing",
    description:
      "I validate functionality, security, and performance to catch issues before your users ever see them.",
    icon: TestTube2,
  },
  {
    number: "06",
    title: "Deployment",
    description:
      "I ship to production carefully and stay engaged to monitor, support, and refine after launch.",
    icon: Rocket,
  },
];
