import { ArrowLink } from '../components/ui/ArrowLink'
import { Reveal } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'
import { leadership, values } from '../content/achievements'
import { person } from '../content/person'
import { usePageMeta } from '../hooks/usePageMeta'

export function About() {
  usePageMeta(
    'About — Michael Oladoye',
    'Michael Oladoye is a software engineer with 3+ years of professional experience, building full-stack products and production frontend systems while completing his degree at ITMO University.'
  )

  return (
    <main id="main" className="page-main">
      <section className="page-hero">
        <div className="shell">
          <div className="page-hero__meta">
            <span>Chapter 02 — About</span>
            <span>Ibadan → Saint Petersburg</span>
          </div>
          <h1 className="page-hero__title">
            The person <em>behind the work.</em>
          </h1>
          <p className="page-hero__lede">
            I’m Michael Oladoye, a software engineer from Nigeria with 3+ years of experience building
            production web products. I’m currently completing my degree in Saint Petersburg.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell about-intro">
          <Reveal>
            <div className="portrait">
              <span className="portrait__caption">Plate 01 — Saint Petersburg</span>
              <span className="portrait__monogram">MO</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="about-intro__text">
              <p>
                I have more than three years of professional software-development experience across frontend
                and full-stack roles. I’ve built products for real businesses and contributed to production
                systems at Avito while pursuing my degree at ITMO University.
              </p>
              <p>
                I enjoy understanding how a product works as a whole: the user experience, the systems behind
                it and the decisions that connect them. I’m especially interested in full-stack engineering,
                scalable products and the possibilities of AI.
              </p>
              <p>
                I bring a product-minded approach to engineering: understand the workflow, make the system
                dependable and measure what changes for the people using it.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell about-story">
          <div className="about-story__label">
            <span className="label muted">The story</span>
            <p className="h3" style={{ marginTop: 10, maxWidth: '12ch' }}>
              Three places, one direction.
            </p>
          </div>
          <div>
            <Reveal>
              <div className="story-block">
                <h3>Ibadan, Nigeria</h3>
                <p>
                  I grew up in Ibadan with an interest in technology and a desire to do something meaningful
                  with it. I was drawn to artificial intelligence early, not because it was fashionable, but
                  because it seemed like a way to solve problems people had been told were impossible.
                </p>
                <p>
                  My long-term ambition is to contribute to the development of technology in Africa and to
                  build products that make a real difference rather than another layer of software.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="story-block">
                <h3>Leaving Nigeria</h3>
                <p>
                  In November 2023 I moved to Russia after receiving a government scholarship through the
                  Russia–Nigeria bilateral education programme. It was an opportunity to study abroad and to
                  pursue a technical education seriously.
                </p>
                <p>
                  Moving meant more than changing countries. I had to adapt to a new culture, a new climate,
                  a different education system and a language I did not speak. I spent a preparatory year
                  studying Russian before starting the degree, and progressed to being able to hold
                  conversations in everyday and professional situations.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="story-block">
                <h3>ITMO University</h3>
                <p>
                  I began my degree in Informatics and Computer Engineering at ITMO in September 2024. The
                  programme introduced me to web applications, APIs, databases, authentication, real-time
                  communication and deployment, but most of what I know came from building outside the
                  syllabus.
                </p>
                <p>
                  University also brought hackathons, technical communities, student leadership and
                  volunteering. I served as president of the Association of Nigerian Students and Scholars in
                  Russia in Saint Petersburg, which taught me more about responsibility than any lecture.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="story-block">
                <h3>Avito</h3>
                <p>
                  From January to October 2026 I worked at Avito as a Software Developer in CRM Growth and
                  Communications. I contributed to production frontend systems across notification,
                  experimentation, attribution and email journeys.
                </p>
                <p>
                  Working in a large production codebase sharpened the habits I had built across earlier
                  product work: trace state carefully, understand the contracts and make changes that hold up
                  after release.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="story-block">
                <h3>What I’m building toward</h3>
                <p>
                  I’m continuing to deepen my backend and architecture skills: Go, distributed systems, data
                  modelling and the engineering decisions behind reliable software. After three years across
                  frontend and full-stack roles, I’m drawn to problems that require understanding the whole
                  system, not just one component.
                </p>
                <p>
                  I’ve learned that building software is about more than making something work. It’s about
                  understanding the problem, making thoughtful decisions and creating something people can
                  depend on. I’m still learning, still building, and looking for problems worth solving.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="shell">
          <SectionHead
            n="02.1"
            label="Values"
            title={
              <>
                What I keep <em>in view.</em>
              </>
            }
            aside={<p>Not a manifesto. Three things that shape how I work with people and what I choose to build.</p>}
          />
          <div className="values-grid">
            {values.map((value) => (
              <div className="value" key={value.n}>
                <span className="value__n">{value.n}</span>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            n="02.2"
            label="Education and leadership"
            title={
              <>
                Learning, then <em>serving.</em>
              </>
            }
          />

          <div className="edu-grid">
            <div className="edu-item">
              <span>2024 — 2028 (expected)</span>
              <h3>{person.degree}</h3>
              <p>{person.university}, Saint Petersburg. Software and computer systems.</p>
            </div>
            <div className="edu-item">
              <span>2023 — 2024</span>
              <h3>Preparatory Russian language studies</h3>
              <p>ITMO University. Russian language and preparation for the degree.</p>
            </div>
          </div>

          <div style={{ marginTop: 54 }}>
            <div className="leadership">
              <div>
                <span className="label muted">Leadership and community</span>
                <p className="h3" style={{ marginTop: 10, maxWidth: '14ch' }}>
                  Engineering is also a way to be useful.
                </p>
                <div style={{ marginTop: 20 }}>
                  <ArrowLink href="/experience">See the full experience</ArrowLink>
                </div>
              </div>
              <div className="leadership__list">
                {leadership.map((item) => (
                  <div className="leadership__item" key={`${item.role}-${item.org}`}>
                    <span>{item.role}</span>
                    <span>{item.org}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
