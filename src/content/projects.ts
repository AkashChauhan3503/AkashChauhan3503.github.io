import type { Project } from "@/types";

export const projectsContent = {
  eyebrow: "Selected work",
  heading: "Products engineered for real businesses.",
  subheading:
    "A selection of enterprise applications I've designed, built, and shipped — each solving a concrete operational problem.",
} as const;

/**
 * Case studies. Copy is written to be honest and outcome-focused: it describes
 * the engineering problem, the approach, and the resulting business value
 * without inventing hard metrics that can't be substantiated.
 */
export const projects: Project[] = [
  {
    slug: "edgeflow",
    title: "EdgeFlow",
    tagline: "Secure mobile broker integrations, in real time.",
    category: "Enterprise Mobile",
    accent: "blue",
    overview:
      "EdgeFlow is an enterprise mobile application built with React Native and Expo that brings secure broker integrations and live data to users on the go. It pairs a polished cross-platform experience with the security posture an enterprise demands.",
    challenges: [
      "Authenticate users securely against third-party broker systems using OAuth2 without leaking credentials.",
      "Keep access and refresh tokens safe on-device while maintaining a seamless session.",
      "Surface real-time data reliably across varying network conditions on both iOS and Android.",
    ],
    solution:
      "I implemented an OAuth2 authentication flow with secure, encrypted token storage and silent refresh, then layered a resilient real-time API integration on top. A single React Native + Expo codebase delivers a consistent, native-feeling experience across platforms.",
    features: [
      "OAuth2 sign-in with secure broker authorization",
      "Encrypted on-device token management and silent refresh",
      "Real-time API data synchronization",
      "Cross-platform iOS & Android from one codebase",
      "Resilient handling of flaky network conditions",
    ],
    technology: ["React Native", "Expo", "OAuth2", "JWT", "REST API", "TypeScript"],
    businessImpact: [
      "Gave users secure, real-time access to broker data from any device.",
      "Reduced platform maintenance cost with a single shared codebase.",
      "Raised the security bar with encrypted token handling end-to-end.",
    ],
    metric: { value: "iOS + Android", label: "One codebase" },
  },
  {
    slug: "lead-management-system",
    title: "Lead Management System",
    tagline: "Automated lead routing that never drops a deal.",
    category: "Sales Operations",
    accent: "purple",
    overview:
      "A lead management platform that captures incoming leads and routes them to the right people automatically, removing the manual hand-offs that cost sales teams time and conversions.",
    challenges: [
      "Eliminate manual, error-prone lead assignment across a growing team.",
      "Apply fair, rule-based allocation so no lead is missed or double-handled.",
      "Give managers visibility into where every lead stands.",
    ],
    solution:
      "I designed automated assignment workflows with configurable allocation rules, backed by an optimized SQL Server schema. The system distributes leads the moment they arrive and keeps a clear audit trail of ownership.",
    features: [
      "Automated rule-based lead assignment",
      "Configurable allocation workflows",
      "Ownership tracking and audit trail",
      "Role-based access for agents and managers",
      "Reporting on lead status and distribution",
    ],
    technology: ["ASP.NET Core", "C#", "SQL Server", "Entity Framework", "REST API"],
    businessImpact: [
      "Cut manual coordination so the team responds to leads faster.",
      "Improved accountability with transparent lead ownership.",
      "Reduced lost leads through reliable, automated routing.",
    ],
    metric: { value: "Automated", label: "Lead allocation" },
  },
  {
    slug: "etrav-tours",
    title: "eTrav Tours",
    tagline: "Travel operations and inquiries, under one roof.",
    category: "Travel Platform",
    accent: "cyan",
    overview:
      "A travel and tour management platform that centralizes inquiry handling and day-to-day operations for a travel business, replacing scattered spreadsheets and email threads with one structured workflow.",
    challenges: [
      "Consolidate inquiries arriving through multiple channels.",
      "Track each inquiry from first contact to booking without losing context.",
      "Keep tour and package information consistent and easy to manage.",
    ],
    solution:
      "I built a structured inquiry management system with clear status tracking and an admin workflow for tours and packages, giving the team a single source of truth for every customer conversation.",
    features: [
      "Centralized inquiry capture and management",
      "Inquiry status tracking through the booking funnel",
      "Tour and package administration",
      "Searchable customer and booking records",
      "Operational dashboard for the team",
    ],
    technology: ["ASP.NET MVC", "C#", "SQL Server", "JavaScript", "Bootstrap"],
    businessImpact: [
      "Centralized inquiries so fewer opportunities slipped through the cracks.",
      "Sped up response times with a clear, shared workflow.",
      "Gave the business reliable visibility into its pipeline.",
    ],
    metric: { value: "Unified", label: "Inquiry pipeline" },
  },
  {
    slug: "solar-franchise",
    title: "Solar Franchise",
    tagline: "B2B franchise management with built-in quoting.",
    category: "B2B Platform",
    accent: "blue",
    overview:
      "A B2B franchise management platform with an integrated quotation workflow, enabling a solar business to manage its franchise network and generate accurate quotes through a consistent, governed process.",
    challenges: [
      "Coordinate franchise operations across multiple partners.",
      "Standardize quotation generation to avoid pricing inconsistencies.",
      "Control access so each franchise sees only what it should.",
    ],
    solution:
      "I implemented a structured quotation workflow alongside franchise management features and role-based access control, ensuring every quote follows the same approved process and data stays partitioned by partner.",
    features: [
      "Franchise network management",
      "Guided quotation workflow",
      "Role-based access control",
      "Standardized pricing and approvals",
      "Operational records per franchise",
    ],
    technology: ["ASP.NET Core", "C#", "SQL Server", "Entity Framework", "Bootstrap"],
    businessImpact: [
      "Standardized quoting reduced pricing errors and rework.",
      "Streamlined coordination across the franchise network.",
      "Improved data governance with partitioned, role-based access.",
    ],
    metric: { value: "Standardized", label: "Quotation flow" },
  },
  {
    slug: "carbon-footprint-trading",
    title: "Carbon Footprint Trading",
    tagline: "A verified marketplace for carbon trading.",
    category: "Marketplace",
    accent: "cyan",
    overview:
      "A marketplace platform supporting carbon credit trading with document verification built into the workflow, bringing trust and structure to transactions between participants.",
    challenges: [
      "Verify supporting documents before trades can proceed.",
      "Model trading workflows with the right states and approvals.",
      "Keep sensitive participant and transaction data secure.",
    ],
    solution:
      "I built document verification into the trading workflow and modeled the marketplace states end-to-end, so trades only progress once requirements are met — with security applied to sensitive data throughout.",
    features: [
      "Document upload and verification workflow",
      "Structured trading lifecycle and approvals",
      "Participant and transaction management",
      "Secure handling of sensitive records",
      "Audit-friendly trade history",
    ],
    technology: ["ASP.NET Core", "C#", "SQL Server", "REST API", "JavaScript"],
    businessImpact: [
      "Built trust into trades with mandatory document verification.",
      "Reduced disputes through a clear, auditable workflow.",
      "Protected sensitive data across the trading lifecycle.",
    ],
    metric: { value: "Verified", label: "Trading workflow" },
  },
  {
    slug: "cinema-bus-ticketing",
    title: "Cinema Bus Ticketing",
    tagline: "QR-validated ticketing, fast and tamper-resistant.",
    category: "Ticketing System",
    accent: "purple",
    overview:
      "A QR-code based ticket validation and management system that makes issuing and checking tickets fast and reliable, replacing manual verification with an instant scan.",
    challenges: [
      "Validate tickets quickly at the point of entry.",
      "Prevent duplicate or fraudulent ticket use.",
      "Manage ticket issuance and status centrally.",
    ],
    solution:
      "I implemented QR-code generation and validation tied to a central ticket store, so each ticket is verified instantly on scan and its status is tracked to prevent reuse.",
    features: [
      "QR-code ticket generation",
      "Instant validation on scan",
      "Duplicate-use prevention",
      "Centralized ticket management",
      "Real-time validation status",
    ],
    technology: ["ASP.NET Core", "C#", "SQL Server", "JavaScript", "REST API"],
    businessImpact: [
      "Sped up entry with instant QR validation.",
      "Reduced fraud and duplicate ticket usage.",
      "Simplified operations with centralized ticket control.",
    ],
    metric: { value: "Instant", label: "QR validation" },
  },
  {
    slug: "payeasy",
    title: "PayEasy",
    tagline: "Compliant domestic money transfers, made simple.",
    category: "Fintech",
    accent: "blue",
    overview:
      "A domestic money transfer platform with secure KYC workflows, enabling compliant transfers while keeping sensitive customer information protected at every step.",
    challenges: [
      "Meet KYC requirements with reliable identity verification.",
      "Protect highly sensitive financial and personal data.",
      "Integrate banking and verification services dependably.",
    ],
    solution:
      "I implemented secure KYC workflows with integrated verification services and applied AES encryption to sensitive data, building a transfer flow that is both compliant and secure by design.",
    features: [
      "Secure KYC verification workflow",
      "Domestic money transfer processing",
      "AES encryption for sensitive data",
      "Banking and verification API integrations",
      "Auditable transaction records",
    ],
    technology: ["ASP.NET Core", "C#", "SQL Server", "REST API", "AES Encryption"],
    businessImpact: [
      "Enabled compliant transfers with dependable KYC verification.",
      "Protected customer data with end-to-end encryption.",
      "Integrated banking services for reliable processing.",
    ],
    metric: { value: "KYC-secure", label: "Money transfer" },
  },
];
