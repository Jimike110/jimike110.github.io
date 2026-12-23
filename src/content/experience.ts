import type { ExperienceEntry } from "./types";

export const experienceDuration =
  new Date().getUTCFullYear() - new Date("2023-08-14").getUTCFullYear();

export const experience: ExperienceEntry[] = [
  {
    id: "codex",
    period: "November 2026 — Present",
    resumePeriod: "Nov ’26–Present",
    start: "2026-11",
    current: true,
    role: "Full-stack Software Engineer",
    org: "CodeX",
    location: "Remote",
    summary:
      "Building high-quality, full-valued, open-source products on a global scale",
    bullets: [
      "Development of Hawk (error and performance monitoring, similar to Sentry) using TypeScript, React, and server-side APIs",
      "Designing Hawk Harness — an execution environment for autonomous AI agents: action validation and self-correction loops based on tests and diagnostic signals",
    ],
    tags: [
      "React",
      "TypeScript",
      "Redux",
      "Node.js",
      "AI/LLM",
      "AI Agents",
      "Harness Engineering",
    ],
  },
  {
    id: "avito",
    period: "January — October 2026",
    resumePeriod: "Jan–Oct 2026",
    start: "2026-01",
    end: "2026-10",
    role: "Software Engineer",
    org: "Avito",
    location: "Remote",
    summary:
      "Production frontend engineering in CRM Growth and Communications, working across notification, campaign and email experiences in a large product codebase",
    bullets: [
      "Helped extract the mobile Notification Center from a monolithic application into a standalone microfrontend while preserving the existing user flow",
      "Strengthened notification state handling across server rendering, loading, caching, retries, deduplicated requests and optimistic updates",
      "Built reusable components and tests for campaign forms and experimentation flows; contributed to backend-driven email verification and profile messaging",
      "Implemented campaign attribution through the web search journey and worked with backend event contracts",
      "Reviewed post-release user and performance signals with the team and helped investigate regressions",
    ],
    tags: ["React", "TypeScript", "Redux", "Go", "Kotlin", "Microfrontends"],
  },
  {
    id: "jimike",
    period: "March 2024 — January 2026",
    resumePeriod: "Mar ’24–Jan ’26",
    start: "2024-03",
    end: "2026-01",
    role: "Full-stack Developer",
    org: "Jimike Codes",
    location: "Remote",
    summary:
      "End-to-end web application development, from frontend architecture and backend integration to performance, accessibility and production releases",
    bullets: [
      // "Developed and launched the Zuccini Studios e-commerce platform with Next.js, TypeScript, Node.js and PostgreSQL. Project reporting recorded a 40% increase in online sales and a 15% increase in conversion",
      "Modernized cdaem.ru with server-rendered and client-side application flows plus GitHub Actions CI/CD; restored payment and real-time chat features for a platform with 1,500+ users and 7,300+ listings",
      // "Improved loading through lazy loading, code splitting, caching and image optimization; project measurements recorded a 45% reduction in TTFB and LCP",
    ],
    tags: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "CI/CD"],
  },
  {
    id: "skailleup",
    period: "August 2023 — March 2024",
    resumePeriod: "Aug ’23–Mar ’24",
    start: "2023-08",
    end: "2024-03",
    role: "Frontend Developer Intern",
    org: "SkailleUp",
    location: "Remote · New York",
    summary:
      "Contributed to a legacy frontend migration to React and TypeScript, building reusable interface components and taking part in code review",
    // bullets: [
    //   "Developed 15+ UI components and reduced code duplication by 30%",
    //   "Contributed to a 20% increase in the release rate for new features, according to project reporting",
    //   "Participated in code reviews and the gradual migration of legacy code",
    // ],
    tags: ["React", "TypeScript", "JavaScript", "Component design"],
  },
];

export const principles = [
  {
    n: "01",
    title: "Understand the problem first",
    body: "The first version is a hypothesis, not a solution. I would rather spend a day understanding the workflow than a week polishing the wrong screen.",
  },
  {
    n: "02",
    title: "Make the system legible",
    body: "Clear state, explicit boundaries and names that mean something. Most frontend bugs are really disagreements about what the data means.",
  },
  {
    n: "03",
    title: "Build for the person using it",
    body: "A kitchen queue, a notification center and a booking flow are all judged by whether someone can finish what they came to do.",
  },
];
