import { Link, useParams } from 'react-router-dom'
import { ProjectVisual } from '../components/ui/ProjectVisual'
import { TagList } from '../components/ui/TagList'
import { getNextProject, getProject, projects } from '../content/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { NotFound } from './NotFound'

export function Project() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProject(slug) : undefined
  const next = slug ? getNextProject(slug) : undefined

  usePageMeta(
    project ? `${project.title} — Michael Oladoye` : 'Project not found — Michael Oladoye',
    project?.summary,
  )

  if (!project) return <NotFound />

  return (
    <main id="main" className="page-main">
      <article>
        <header className="case-hero">
          <div className="shell">
            <Link to="/work" className="case-back">
              ← All work
            </Link>
            <div className="case-hero__meta">
              <span>{project.category}</span>
              <span>{project.year}</span>
              {project.confidential ? <span>Confidential</span> : null}
            </div>
            <h1 className="case-hero__title">{project.title}</h1>
            <p className="case-hero__summary">{project.summary}</p>

            <dl className="meta-grid">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt>Team</dt>
                <dd>{project.team ?? 'Independent'}</dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>{project.duration ?? project.status ?? 'Ongoing'}</dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="shell case-cover">
          <ProjectVisual
            project={project}
            variant="case"
            index={projects.findIndex((item) => item.slug === project.slug)}
          />
          <div className="case-cover__caption">
            <span>{project.subtitle}</span>
            <span>{project.stack.slice(0, 4).join(' · ')}</span>
          </div>
        </div>

        <div className="shell case-body">
          <aside className="case-aside" aria-label="Case study contents">
            <a href="#overview">Overview</a>
            <a href="#problem">The problem</a>
            <a href="#approach">Approach</a>
            <a href="#decisions">Technical decisions</a>
            <a href="#implementation">Implementation</a>
            <a href="#challenges">Challenges</a>
            <a href="#results">Results</a>
            <a href="#lessons">What I learned</a>
          </aside>

          <div className="case-content">
            <section className="case-section" id="overview">
              <span className="case-section__num">01</span>
              <h2>Overview</h2>
              <p>{project.overview}</p>
              <div style={{ marginTop: 18 }}>
                <TagList items={project.stack} />
              </div>
            </section>

            <section className="case-section" id="problem">
              <span className="case-section__num">02</span>
              <h2>The problem</h2>
              <p>{project.problem}</p>
              <h3>Constraints</h3>
              <ul className="case-list">
                {project.constraints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="case-section" id="approach">
              <span className="case-section__num">03</span>
              <h2>Approach</h2>
              <ul className="case-list">
                {project.approach.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="case-section" id="decisions">
              <span className="case-section__num">04</span>
              <h2>Technical decisions</h2>
              <div className="decision-grid">
                {project.technicalDecisions.map((decision) => (
                  <div className="decision" key={decision.title}>
                    <h3>{decision.title}</h3>
                    <p>{decision.body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="case-section" id="implementation">
              <span className="case-section__num">05</span>
              <h2>Implementation</h2>
              <ul className="case-list">
                {project.implementation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {project.gallery?.length ? (
                <div className={`case-gallery case-gallery--${project.galleryFit ?? 'wide'}`}>
                  {project.gallery.map((item) => (
                    <figure key={item.src}>
                      <img src={item.src} alt={item.alt} loading="lazy" />
                      {item.caption ? <figcaption>{item.caption}</figcaption> : null}
                    </figure>
                  ))}
                </div>
              ) : null}
            </section>

            <section className="case-section" id="challenges">
              <span className="case-section__num">06</span>
              <h2>Challenges and trade-offs</h2>
              <div className="decision-grid">
                {project.challenges.map((challenge) => (
                  <div className="decision" key={challenge.title}>
                    <h3>{challenge.title}</h3>
                    <p>{challenge.body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="case-section" id="results">
              <span className="case-section__num">07</span>
              <h2>Results</h2>
              <ul className="case-list">
                {project.results.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {project.status ? (
                <p style={{ marginTop: 18 }}>
                  <strong>Status:</strong> {project.status}
                </p>
              ) : null}
              {project.confidential ? (
                <p style={{ marginTop: 18 }}>
                  This case study is written at the level of engineering problems and approaches. It contains
                  no internal code, architecture, metrics or screenshots.
                </p>
              ) : null}
              {project.links?.length ? (
                <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 20 }}>
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      className="arrow-link"
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </section>

            <section className="case-section" id="lessons">
              <span className="case-section__num">08</span>
              <h2>What I learned</h2>
              <ul className="case-list">
                {project.lessons.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {next ? (
              <Link to={`/work/${next.slug}`} className="next-project" data-cursor="Next">
                <span className="next-project__label">Next chapter</span>
                <span className="next-project__title">
                  {next.title}
                  <svg viewBox="0 0 16 16" fill="none" width="34" height="34" aria-hidden="true">
                    <path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </span>
              </Link>
            ) : null}
          </div>
        </div>
      </article>
    </main>
  )
}
