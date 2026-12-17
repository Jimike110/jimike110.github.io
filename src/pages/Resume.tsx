import { usePageMeta } from "../hooks/usePageMeta";
import { buildResume } from "../i18n/resume";
import { RESUME_PATHS } from "../i18n/locale";
import type { Locale } from "../i18n/locale";
import { pdfManifest } from "../content/i18n/pdfManifest";
import { LanguageSwitch } from "../components/resume/LanguageSwitch";

interface ResumeProps {
  locale?: Locale;
}

export function Resume({ locale = "en" }: ResumeProps) {
  const r = buildResume(locale);
  const pdf = pdfManifest[locale];

  usePageMeta(r.title, r.description, {
    locale,
    path: RESUME_PATHS[locale],
  });

  return (
    <main id="main" className="page-main resume-page">
      <div className="shell">
        <div className="resume-toolbar">
          <div>
            <span className="label muted">{r.chapter}</span>
            <p>{r.note}</p>
          </div>
          <div className="resume-toolbar__actions">
            <LanguageSwitch locale={locale} label={r.languageLabel} />
            {pdf ? (
              <a
                className="btn"
                href={`/cv/${pdf.file}`}
                download
                data-cursor="Save"
              >
                {r.download}
              </a>
            ) : (
              <button
                type="button"
                className="btn"
                onClick={() => window.print()}
                title={r.pdfMissing}
              >
                {r.print}
              </button>
            )}
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => window.print()}
            >
              {r.print}
            </button>
          </div>
        </div>

        <div className="resume-sheet" lang={locale}>
          <header>
            <h1>{r.name}</h1>
            <p className="resume-role">{r.roleLine}</p>
            <div className="resume-contact">
              <span>{r.tz}</span>
              <a href={`mailto:${r.email}`}>{r.email}</a>
              <a href={r.github} target="_blank" rel="noreferrer noopener">
                {r.githubLabel}
              </a>
              <a href={r.linkedin} target="_blank" rel="noreferrer noopener">
                {r.linkedinLabel}
              </a>
            </div>
          </header>

          <section className="resume-section">
            <h2>{r.sections.skills}</h2>
            <div className="resume-skills">
              {r.skills.map((group) => (
                <div key={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.items}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section">
            <h2>{r.sections.work}</h2>
            {r.experience.map((entry) => (
              <div className="resume-entry" key={`${entry.role}-${entry.org}`}>
                <div className="resume-entry__date">{entry.date}</div>
                <div>
                  <h3>{entry.role}</h3>
                  <div className="resume-entry__org">
                    {entry.org}
                    {entry.location ? ` · ${entry.location}` : ""}
                  </div>
                  <p>{entry.summary}</p>
                  <ul>
                    {entry.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </section>

          <section className="resume-section">
            <h2>{r.sections.projects}</h2>
            <div className="resume-projects">
              {r.projects.map((project) => (
                <div key={project.title}>
                  <div className="resume-projects__header">
                    <h3>{project.title}</h3>
                    {2+2==4 ? (
                      <a
                        className="resume-projects__link"
                        href={project.href}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {project.linkLabel}
                      </a>
                    ) : null}
                  </div>
                  <p>{project.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section">
            <h2>{r.sections.education}</h2>
            <div className="resume-entry">
              <div className="resume-entry__date">{r.education.date}</div>
              <div>
                <h3>{r.education.degree}</h3>
                <div className="resume-entry__org">{r.education.org}</div>
              </div>
            </div>
          </section>

          <section className="resume-section">
            <h2>{r.sections.recognitionLeadership}</h2>
            <div className="resume-projects">
              <div>
                <h3>{r.sections.recognition}</h3>
                <p>{r.recognition}</p>
              </div>
              <div>
                <h3>{r.sections.leadership}</h3>
                <p>{r.leadership}</p>
              </div>
            </div>
          </section>

          <section className="resume-section">
            <h2>{r.sections.recommendations}</h2>
            <div className="resume-recommendations">
              {r.recommendations.map((group) => (
                <div key={group.name}>
                  <h3>{group.name}</h3>
                  <p>{group.about}</p>
                  {group.link ? (
                    <a
                      href={group.link}
                      target="_blank"
                      rel="noreferrer noopener"
                    />
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section">
            <h2>{r.sections.languages}</h2>
            <div className="resume-languages">
              {r.languages.map((group) => (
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
