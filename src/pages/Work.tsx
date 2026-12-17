import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLink } from '../components/ui/ArrowLink'
import { ProjectVisual } from '../components/ui/ProjectVisual'
import { Reveal } from '../components/ui/Reveal'
import { categories, projects } from '../content/projects'
import type { ProjectCategory } from '../content/types'
import { usePageMeta } from '../hooks/usePageMeta'
import { resumeHref } from '../i18n/locale'

type Filter = (typeof categories)[number]
type View = 'grid' | 'list'

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" width="14" height="14" aria-hidden="true">
      <path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function Work() {
  usePageMeta(
    'Selected work — Michael Oladoye',
    'Six selected projects across product engineering, full-stack systems, mobile and production frontend work.',
  )

  const [filter, setFilter] = useState<Filter>('All')
  const [view, setView] = useState<View>('grid')

  const filtered: ProjectCategory[] | null =
    filter === 'All' ? null : ([filter] as ProjectCategory[])
  const visible = filtered ? projects.filter((p) => filtered.includes(p.category)) : projects

  return (
    <main id="main" className="page-main">
      <section className="page-hero">
        <div className="shell">
          <div className="page-hero__meta">
            <span>Chapter 01 — Work</span>
            <span>
              {String(visible.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
          </div>
          <h1 className="page-hero__title">
            Selected <em>work.</em>
          </h1>
          <p className="page-hero__lede">
            Product engineering, full-stack systems, mobile and production frontend work. Each case study
            explains the problem, the decisions and what actually shipped.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <div className="filter-bar">
            <div className="filters" role="group" aria-label="Filter projects">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={`filter${filter === category ? ' is-active' : ''}`}
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="view-toggle" role="group" aria-label="Layout">
              <button
                type="button"
                className={view === 'grid' ? 'is-active' : ''}
                aria-pressed={view === 'grid'}
                aria-label="Grid view"
                onClick={() => setView('grid')}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <rect x="1" y="1" width="5" height="5" stroke="currentColor" />
                  <rect x="8" y="1" width="5" height="5" stroke="currentColor" />
                  <rect x="1" y="8" width="5" height="5" stroke="currentColor" />
                  <rect x="8" y="8" width="5" height="5" stroke="currentColor" />
                </svg>
              </button>
              <button
                type="button"
                className={view === 'list' ? 'is-active' : ''}
                aria-pressed={view === 'list'}
                aria-label="List view"
                onClick={() => setView('list')}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M1 2h12M1 7h12M1 12h12" stroke="currentColor" />
                </svg>
              </button>
            </div>
          </div>

          {view === 'list' ? (
            <div className="work-list">
              {visible.map((project, index) => (
                <Link className="work-row" to={`/work/${project.slug}`} key={project.slug} data-cursor="Read">
                  <span className="work-row__num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="work-row__title">{project.title}</span>
                  <span className="work-row__cat">{project.category}</span>
                  <span className="work-row__year">{project.year}</span>
                  <span className="work-row__arrow">
                    <Arrow />
                  </span>
                  <span className="work-row__summary">{project.summary}</span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="project-grid">
              {visible.map((project, index) => (
                <Reveal key={project.slug} delay={(index % 2) * 0.06}>
                  <Link className="project-card" to={`/work/${project.slug}`} data-cursor="Read">
                    <ProjectVisual
                      project={project}
                      variant="card"
                      index={projects.findIndex((item) => item.slug === project.slug)}
                    />
                    <div className="project-card__body">
                      <div>
                        <h2 className="project-card__title">{project.title}</h2>
                        <p className="project-card__summary">{project.summary}</p>
                      </div>
                      <div className="project-card__meta">
                        {project.category}
                        <br />
                        {project.year}
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          {visible.length === 0 ? (
            <div className="empty-state" style={{ marginTop: 30 }}>
              <h3>No projects in this category yet.</h3>
              <p>Try another filter, or view the complete index.</p>
            </div>
          ) : null}

          <div style={{ marginTop: 48, display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
            <ArrowLink href="/archive">Earlier experiments</ArrowLink>
            <ArrowLink href={resumeHref()}>See the résumé</ArrowLink>
          </div>
        </div>
      </section>
    </main>
  )
}
