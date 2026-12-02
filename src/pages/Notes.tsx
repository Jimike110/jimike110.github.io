import { Link } from 'react-router-dom'
import { ArrowLink } from '../components/ui/ArrowLink'
import { notes, publishedNotes } from '../content/notes'
import { usePageMeta } from '../hooks/usePageMeta'

export function Notes() {
  usePageMeta(
    'Notes — Michael Oladoye',
    'Writing about production frontend, learning Go and building software for real businesses.',
  )

  return (
    <main id="main" className="page-main">
      <section className="page-hero">
        <div className="shell">
          <div className="page-hero__meta">
            <span>Chapter 05 — Notes</span>
            <span>{String(publishedNotes.length).padStart(2, '0')} published</span>
          </div>
          <h1 className="page-hero__title">
            Thinking <em>in public.</em>
          </h1>
          <p className="page-hero__lede">
            Occasional writing about production frontend, learning Go and building software for real
            businesses. No schedule, no filler.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          {publishedNotes.length === 0 ? (
            <div className="empty-state">
              <h3>Notes are being written.</h3>
              <p>
                There are no published articles yet. These three are in progress and will appear here when
                they are ready. Drafts are not presented as finished writing.
              </p>
              <ul>
                {notes.map((note) => (
                  <li key={note.slug}>
                    {note.title} — <span className="muted">{note.category}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 10 }}>
                <ArrowLink href="/contact">Suggest a topic</ArrowLink>
              </div>
            </div>
          ) : (
            <div className="note-list">
              {publishedNotes.map((note) => (
                <Link className="note-row" to={`/notes/${note.slug}`} key={note.slug} data-cursor="Read">
                  <span className="note-row__date">{note.date}</span>
                  <h2 className="note-row__title" style={{ fontFamily: 'var(--serif)', fontWeight: 300 }}>
                    {note.title}
                  </h2>
                  <span className="note-row__tag">{note.category}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
