import { achievements, leadership } from "../content/achievements";
import { experience, experienceDuration } from "../content/experience";
import { person } from "../content/person";
import { projects } from "../content/projects";
import { usePageMeta } from "../hooks/usePageMeta";

const skills = [
  {
    title: "Frontend",
    items:
      "TypeScript, JavaScript (ES6+), React, Redux, HTML5, CSS3/SCSS, Next.js, Vite, Webpack, accessibility",
  },
  {
    title: "Architecture and APIs",
    items:
      "Microfrontends, component design, state management, SSR, REST APIs, HTTP/HTTPS",
  },
  {
    title: "Quality and performance",
    items:
      "Jest, React Testing Library, Playwright, unit/integration testing, Core Web Vitals, Grafana, Sentry",
  },
  {
    title: "Backend and data",
    items: "Node.js, Go, PostgreSQL, Kotlin, SQL, data modelling",
  },
  {
    title: "Delivery and collaboration",
    items:
      "Git, CI/CD, Docker, *nix, Figma, Jira, Confluence, technical documentation",
  },
  {
    title: "AI Agents/LLM",
    items: "Claude Code, Codex, GitHub Copilot, Cursor, Opencode, LLM APIs",
  },
];

const languages = [
  {
    name: "English",
    proficiency: "Native Speaker",
  },
  {
    name: "Russian",
    proficiency: "B2",
  },
];

const recommendations = [
  {
    name: "Andrew Churkin",
    about: "Team Lead, Avito",
    link: "",
  },
  {
    name: "Ekaterina Fedina",
    about: "Software Engineer, Avito",
    link: "",
  },
];

export function Resume() {
  usePageMeta(
    "Résumé — Michael Oladoye",
    `Software Engineer with ${experienceDuration}+ years of professional experience across production frontend and full-stack development.`
  );

  return (
    <main id="main" className="page-main resume-page">
      <div className="shell">
        <div className="resume-toolbar">
          <div>
            <span className="label muted">Chapter 06 — Résumé</span>
            <p>Print or save as PDF from your browser’s print dialog.</p>
          </div>
          <button type="button" className="btn" onClick={() => window.print()}>
            Print / Save as PDF
          </button>
        </div>

        <div className="resume-sheet">
          <header>
            <h1>{person.name}</h1>
            <p className="resume-role">
              Software Engineer · {experienceDuration}+ years · React /
              TypeScript / Backend / Web Architecture
            </p>
            <div className="resume-contact">
              <span>Europe (UTC+3)</span>
              <a href={`mailto:${person.email}`}>{person.email}</a>
              <a href={person.github} target="_blank" rel="noreferrer noopener">
                github.com/Jimike110
              </a>
              <a
                href={person.linkedin}
                target="_blank"
                rel="noreferrer noopener"
              >
                linkedin.com/in/jimike
              </a>
            </div>
          </header>

          {/* <section className="resume-section">
            <h2>Summary</h2>
            <p style={{ fontSize: 11.5, lineHeight: 1.6, color: '#5c5b63' }}>
              Software Engineer with 3+ years of professional experience across frontend and full-stack
              development. Delivered customer-facing web products at Jimike Codes and contributed to production
              frontend systems at Avito. Experienced with React, TypeScript, web architecture, Node.js, Go and
              PostgreSQL, with a product-minded approach to state, performance and real-world workflows.
              Currently completing a BSc in Informatics and Computer Engineering at ITMO University.
            </p>
          </section> */}

          <section className="resume-section">
            <h2>Technical skills</h2>
            <div className="resume-skills">
              {skills.map((group) => (
                <div key={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.items}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section">
            <h2>Work experience</h2>
            {experience.map((entry) => (
              <div className="resume-entry" key={`${entry.role}-${entry.org}`}>
                <div
                  className="resume-entry__date"
                  aria-label={entry.period}
                  title={entry.period}
                >
                  {entry.resumePeriod ?? entry.period}
                </div>
                <div>
                  <h3>{entry.role}</h3>
                  <div className="resume-entry__org">
                    {entry.org}
                    {entry.location ? ` · ${entry.location}` : ""}
                  </div>
                  <p>{entry.summary}</p>
                  <ul>
                    {(entry.bullets ?? []).map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </section>

          <section className="resume-section">
            <h2>Selected projects</h2>
            <div className="resume-projects">
              {projects.slice(0, 4).map((project) => (
                <div key={project.slug}>
                  <div className="resume-projects__header">
                    <h3>{project.title}</h3>
                    <a
                      className="resume-projects__link"
                      href={project?.links?.[0]?.href}
                      target="_blank"
                    >
                      {project?.links?.[0]?.label}
                    </a>
                  </div>
                  <p>{project.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section">
            <h2>Education</h2>
            <div className="resume-entry">
              <div className="resume-entry__date">2024 — 2028</div>
              <div>
                <h3>BSc, Computer Science & Engineering</h3>
                <div className="resume-entry__org">
                  ITMO University, Saint Petersburg
                </div>
              </div>
            </div>
          </section>

          <section className="resume-section">
            <h2>Recognition and leadership</h2>
            <div className="resume-projects">
              <div>
                <h3>Recognition</h3>
                <p>
                  {achievements
                    .slice(0, 4)
                    .map((item) => item.title)
                    .join(" · ")}
                </p>
              </div>
              <div>
                <h3>Leadership</h3>
                <p>
                  {leadership
                    .map((item) => `${item.role}, ${item.org}`)
                    .join(" · ")}
                </p>
              </div>
            </div>
          </section>

          <section className="resume-section">
            <h2>Recommendations</h2>
            <div className="resume-recommendations">
              {recommendations.map((group) => (
                <div key={group.name}>
                  <h3>{group.name}</h3>
                  <p>{group.about}</p>
                  {group.link ? <a href={group.link} target="_blank" /> : null}
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section">
            <h2>Spoken Languages</h2>
            <div className="resume-languages">
              {languages.map((group) => (
                <div key={group.name}>
                  <h3>{group.name}</h3>
                  <p>{group.proficiency}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
