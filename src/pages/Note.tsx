import { Link, useParams } from 'react-router-dom'
import { notes } from '../content/notes'
import { usePageMeta } from '../hooks/usePageMeta'

export function Note() {
  const { slug } = useParams<{ slug: string }>()
  const note = notes.find((item) => item.slug === slug)
  const published = note?.status === 'published'

  usePageMeta(
    published && note ? `${note.title} — Michael Oladoye` : 'Note — Michael Oladoye',
    note?.excerpt,
  )

  return (
    <main id="main" className="page-main">
      <section className="page-hero">
        <div className="shell">
          <div className="page-hero__meta">
            <span>Notes</span>
            <span>{note?.category ?? 'Writing'}</span>
          </div>
          <h1 className="page-hero__title" style={{ fontSize: 'clamp(36px,6vw,76px)' }}>
            {note?.title ?? 'This note does not exist.'}
          </h1>
          <p className="page-hero__lede">{note?.excerpt}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          {published && note?.body ? (
            <div className="prose">
              {note.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>Not published yet.</h3>
              <p>
                This note is still a draft. It is listed in the content file so it can be finished properly,
                but it is not presented as published writing.
              </p>
              <div style={{ marginTop: 10 }}>
                <Link className="arrow-link" to="/notes">
                  Back to notes
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
