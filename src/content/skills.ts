import {
  Code2,
  LayoutTemplate,
  Server,
  KeyRound,
  Database,
  Wrench,
} from "lucide-react";
import type { SkillGroup } from "@/types";

export const skillsContent = {
  eyebrow: "Capabilities",
  heading: "A full-stack toolkit, applied in production.",
  subheading:
    "The technologies I reach for to design, build, secure, and scale software — chosen for fit, not fashion.",
} as const;

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["C#", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Frontend",
    icon: LayoutTemplate,
    skills: ["React Native", "Expo", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      ".NET Core",
      ".NET Framework",
      "ASP.NET Core",
      "ASP.NET MVC",
      "REST APIs",
    ],
  },
  {
    title: "Auth & Security",
    icon: KeyRound,
    skills: ["OAuth2", "JWT", "API Security", "AES Encryption"],
  },
  {
    title: "Data",
    icon: Database,
    skills: [
      "SQL Server",
      "Entity Framework",
      "Stored Procedures",
      "Performance Tuning",
    ],
  },
  {
    title: "Tools & DevOps",
    icon: Wrench,
    skills: ["Git", "GitHub", "Docker", "Visual Studio", "Postman", "IIS"],
  },
];
