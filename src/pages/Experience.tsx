import { ArrowLink } from '../components/ui/ArrowLink'
import { Reveal } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'
import { TagList } from '../components/ui/TagList'
import { achievements, leadership } from '../content/achievements'
import { experience } from '../content/experience'
import { usePageMeta } from '../hooks/usePageMeta'

export function Experience() {
  usePageMeta(
    'Experience — Michael Oladoye',
    'More than three years of software development across full-stack product work, frontend engineering and production systems at Avito.'
  )

  const unverified = achievements.some((item) => !item.verified)

  return (
    <main id="main" className="page-main">
      <section className="page-hero">
        <div className="shell">
          <div className="page-hero__meta">
            <span>Chapter 03 — Experience</span>
            <span>August 2023 — October 2026</span>
          </div>
          <h1 className="page-hero__title">
            A short <em>timeline.</em>
          </h1>
          <p className="page-hero__lede">
            More than three years of software development, from full-stack products for businesses to
            production frontend systems at Avito. The progression matters as much as the titles.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <div className="timeline">
            {experience.map((entry) => (
              <Reveal key={`${entry.role}-${entry.org}`}>
                <div className="timeline__item">
                  <div className="timeline__date">
                    {entry.period}
                    {entry.location ? (
                      <>
                        <br />
                        <span style={{ letterSpacing: '0.04em', textTransform: 'none' }}>{entry.location}</span>
                      </>
                    ) : null}
                  </div>
                  <div>
                    <h2 className="timeline__role">{entry.role}</h2>
                    <div className="timeline__org">{entry.org}</div>
                    <div className="timeline__body">
                      <p>{entry.summary}</p>
                      {entry.bullets?.length ? (
                        <ul style={{ marginTop: 12 }}>
                          {entry.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      ) : null}
                      {entry.tags?.length ? (
                        <div style={{ marginTop: 16 }}>
                          <TagList items={entry.tags} />
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="shell">
          <SectionHead
            n="03.1"
            label="Recognition"
            title={
              <>
                Selected <em>recognition.</em>
              </>
            }
            aside={
              <p>
                Competition results and awards from university and student programmes. Details are being
                confirmed against certificates before they are treated as final.
              </p>
            }
          />
          <div className="awards-grid">
            {achievements.map((item) => (
              <div className="award" key={item.title}>
                {item.year ? <span className="award__year">{item.year}</span> : null}
                <h3>
                  {item.title}
                  {!item.verified ? (
                    <span title="Pending confirmation" aria-label="Pending confirmation">
                      {' '}
                      †
                    </span>
                  ) : null}
                </h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
          {unverified ? (
            <p className="muted" style={{ marginTop: 14, fontSize: 11 }}>
              † Awaiting final confirmation. These entries are part of the working draft and will be verified
              before publication.
            </p>
          ) : null}
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            n="03.2"
            label="Leadership and volunteering"
            title={
              <>
                Beyond the <em>codebase.</em>
              </>
            }
            aside={<p>Community work, student representation and events. This is part of the engineering story, not a separate one.</p>}
          />

          <div className="leadership">
            <div>
              <p className="body-copy">
                I have spent time in student communities, cultural programmes and volunteering. It taught me
                how to organise people, how to communicate across languages, and how much of engineering is
                really about trust.
              </p>
              <div style={{ marginTop: 22 }}>
                <ArrowLink href="/resume">Open the résumé</ArrowLink>
              </div>
            </div>
            <div className="leadership__list">
              {leadership.map((item) => (
                <div className="leadership__item" key={`${item.role}-${item.org}`}>
                  <span>{item.role}</span>
                  <span>{item.org}</span>
                </div>
              ))}
              <div className="leadership__item">
                <span>Volunteer</span>
                <span>Student integration events at ITMO</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
