import type { ExperienceItem } from "@/types";

export const experienceContent = {
  eyebrow: "Experience",
  heading: "Three years shipping enterprise-grade software.",
  subheading:
    "Hands-on engineering across mobile, web, and backend — owning features from first commit to production.",
} as const;

export const experience: ExperienceItem[] = [
  {
    role: "Software Developer",
    company: "MOS Utility Limited",
    period: "Jul 2022 – Present",
    location: "Mumbai, India",
    summary:
      "Engineer enterprise web and mobile products end-to-end — from secure API design and database performance to production stability for applications used by thousands of customers.",
    achievements: [
      "Built EdgeFlow, a React Native + Expo mobile application with OAuth2 authentication, secure token management, and real-time API integration.",
      "Delivered and maintained 6+ production enterprise applications using ASP.NET, C#, SQL Server, and JavaScript.",
      "Designed and integrated 15+ third-party REST APIs spanning payment gateways, SMS providers, Aadhaar and PAN verification, banking services, and KYC platforms.",
      "Improved SQL Server performance through indexing, query optimization, and stored-procedure refactoring.",
      "Resolved complex production issues through systematic debugging, monitoring, and root-cause analysis.",
      "Implemented AES encryption to protect sensitive customer information at rest and in transit.",
      "Conducted peer code reviews and maintained clear technical documentation to keep the codebase healthy.",
    ],
  },
];
