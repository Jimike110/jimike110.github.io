/**
 * Résumé copy and data.
 *
 * Every translatable string carries a stable id so the translation pipeline
 * (`scripts/cv/translate.mjs`) can map English → Russian and detect when the
 * English changes. Proper nouns (names, companies, URLs) are marked `keep`
 * in the pipeline and stay in their original form in both languages.
 */

export interface ResumeSkill {
  id: string;
  title: string;
  items: string;
}

export interface ResumeLanguage {
  id: string;
  name: string;
  proficiency: string;
}

export interface ResumeRecommendation {
  id: string;
  name: string;
  about: string;
  link: string;
}

export const resumeCopy = {
  chapter: "Chapter 06 — Résumé",
  note: "Download the PDF in either language, or print from your browser’s dialog.",
  download: "Download PDF",
  print: "Print / Save as PDF",
  pdfMissing: "PDF not generated yet",
  languageLabel: "Language",
  role: "Software Engineer",
  stack: "React / TypeScript / Backend / Web Architecture",
  tz: "Europe (UTC+3)",
  /** Russian page title; the name is a fixed transliteration, not a translation. */
  titleRu: "Резюме — Майкл Оладое",
  /** Russian meta description (hand-written; meta copy is not machine-translated). */
  descriptionRu:
    "Разработчик ПО с опытом production фронтенда и full-stack разработке: React, TypeScript, Node.js, Go, PostgreSQL.",
  sections: {
    skills: "Technical skills",
    work: "Work experience",
    projects: "Selected projects",
    education: "Education",
    recognitionLeadership: "Recognition and leadership",
    recommendations: "Recommendations",
    languages: "Spoken Languages",
    recognition: "Recognition",
    leadership: "Leadership",
  },
  education: {
    // date: "2024 — 2028",
    degree: "BSc, Computer Science & Engineering",
    org: "ITMO University, Saint Petersburg",
  },
};

export const skills: ResumeSkill[] = [
  {
    id: "frontend",
    title: "Frontend",
    items:
      "TypeScript, JavaScript (ES6+), React, Redux, HTML5, CSS3/SCSS, Next.js, Vite, Webpack, accessibility",
  },
  {
    id: "architecture",
    title: "Architecture and APIs",
    items:
      "Microfrontends, component design, state management, SSR, REST APIs, HTTP/HTTPS",
  },
  {
    id: "quality",
    title: "Quality and performance",
    items:
      "Jest, React Testing Library, Playwright, unit/integration testing, Core Web Vitals, Grafana, Sentry",
  },
  {
    id: "backend",
    title: "Backend and data",
    items: "Node.js, Go, PostgreSQL, Kotlin, SQL, data modelling",
  },
  {
    id: "delivery",
    title: "Delivery and collaboration",
    items:
      "Git, CI/CD, Docker, *nix, Figma, Jira, Confluence, technical documentation",
  },
  {
    id: "ai",
    title: "AI Agents/LLM",
    items: "Claude Code, Codex, GitHub Copilot, Cursor, Opencode, LLM APIs",
  },
];

export const languageLevels: ResumeLanguage[] = [
  {
    id: "english",
    name: "English",
    proficiency: "Native Speaker",
  },
  {
    id: "russian",
    name: "Russian",
    proficiency: "B2",
  },
];

export const recommendations: ResumeRecommendation[] = [
  {
    id: "andrew",
    name: "Andrew Churkin",
    about: "Team Lead, Avito",
    link: "",
  },
  {
    id: "ekaterina",
    name: "Ekaterina Fedina",
    about: "Software Engineer, Avito",
    link: "",
  },
];
