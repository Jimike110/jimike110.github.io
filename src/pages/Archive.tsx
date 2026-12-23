import { ArrowLink } from '../components/ui/ArrowLink'
import { archive } from '../content/archive'
import { usePageMeta } from '../hooks/usePageMeta'

export function Archive() {
  usePageMeta(
    'Archive — Michael Oladoye',
    'Interactive timelines, an exercise browser and visual design studies.',
  )

  return (
    <main id="main" className="page-main">
      <section className="page-hero">
        <div className="shell">
          <div className="page-hero__meta">
            <span>Archive</span>
            <span>{String(archive.length).padStart(2, '0')} experiments</span>
          </div>
          <h1 className="page-hero__title">
            Earlier <em>experiments.</em>
          </h1>
          <p className="page-hero__lede">
            Smaller projects exploring navigation, animation and visual design.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <div className="archive-grid">
            {archive.map((project) => (
              <a
                className="archive-card"
                key={project.slug}
                href={project.href}
                target={project.href.startsWith('http') ? '_blank' : undefined}
                rel={project.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                data-cursor="Open"
              >
                <div className="archive-card__media">
                  {project.image ? (
                    <img src={project.image} alt={project.title} loading="lazy" />
                  ) : (
                    <span className="archive-card__type" aria-hidden="true">{project.title.split(' ')[0]}</span>
                  )}
                </div>
                <h3>{project.title}</h3>
                <p>
                  {project.category} · {project.year}
                </p>
                <p style={{ marginTop: 6 }}>{project.summary}</p>
              </a>
            ))}
          </div>

          <div style={{ marginTop: 44 }}>
            <ArrowLink href="/work">Back to selected work</ArrowLink>
          </div>
        </div>
      </section>
    </main>
  )
}
