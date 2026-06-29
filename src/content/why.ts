import {
  CalendarClock,
  Boxes,
  PlugZap,
  Building2,
  Layers,
  ShieldCheck,
} from "lucide-react";
import type { Stat, ValueProp } from "@/types";

export const whyContent = {
  eyebrow: "Why work with me",
  heading: "An engineer who ships — and stays accountable.",
  subheading:
    "I bring production experience, a security-first mindset, and a bias for clean, lasting solutions to every engagement.",
} as const;

export const stats: Stat[] = [
  {
    value: "3+",
    label: "Years of experience",
    description: "Building enterprise software in production.",
    icon: CalendarClock,
  },
  {
    value: "6+",
    label: "Production applications",
    description: "Shipped and maintained, used by real businesses.",
    icon: Boxes,
  },
  {
    value: "15+",
    label: "API integrations",
    description: "Payments, KYC, banking, SMS and verification services.",
    icon: PlugZap,
  },
];

export const valueProps: ValueProp[] = [
  {
    title: "Enterprise software",
    description:
      "Experience with the scale, security, and reliability that serious business applications demand.",
    icon: Building2,
  },
  {
    title: "Clean architecture",
    description:
      "Well-structured, maintainable code that your team can build on with confidence for years.",
    icon: Layers,
  },
  {
    title: "Reliable delivery",
    description:
      "A clear process and end-to-end ownership that turn requirements into shipped, working software.",
    icon: ShieldCheck,
  },
];
