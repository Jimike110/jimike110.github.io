import { ArrowLink } from '../components/ui/ArrowLink'
import { Reveal } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'
import { TagList } from '../components/ui/TagList'
import { engagements, faqs, process, services } from '../content/services'
import { usePageMeta } from '../hooks/usePageMeta'

export function Services() {
  usePageMeta(
    'Services — Michael Oladoye',
    'Frontend engineering, full-stack web applications, MVP development and frontend rescue work with React, TypeScript, Go and PostgreSQL.',
  )

  return (
    <main id="main" className="page-main">
      <section className="page-hero">
        <div className="shell">
          <div className="page-hero__meta">
            <span>Chapter 04 — Services</span>
            <span>No fixed price list</span>
          </div>
          <h1 className="page-hero__title">
            What I can <em>build with you.</em>
          </h1>
          <p className="page-hero__lede">
            I work on product frontends, full-stack web applications and MVPs where the problem is real and
            the scope can be defined. No agency language, no invented packages.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <div className="service-list">
            {services.map((service) => (
              <Reveal key={service.n}>
                <div className="service-row">
                  <div className="service-row__n">{service.n}</div>
                  <h2 className="h3" style={{ fontSize: 'clamp(24px,3.2vw,40px)' }}>
                    {service.title}
                  </h2>
                  <div>
                    <p className="service-row__desc">{service.description}</p>
                    <div className="service-row__tags">
                      <TagList items={service.deliverables} />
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
            n="04.1"
            label="Process"
            title={
              <>
                Four steps, <em>no theatre.</em>
              </>
            }
            aside={<p>The process is simple because the work is hard enough. Each step ends with something you can read or use.</p>}
          />
          <div className="process-grid">
            {process.map((step) => (
              <div className="process-step" key={step.n}>
                <span className="process-step__n">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            n="04.2"
            label="Ways to work together"
            title={
              <>
                Three ways <em>in.</em>
              </>
            }
            aside={<p>Most engagements start with a short conversation about the problem, the constraints and what already exists.</p>}
          />
          <div className="engagement">
            {engagements.map((item) => (
              <div className="engagement__item" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 46 }}>
            <ArrowLink href="/contact">Tell me about the project</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="shell">
          <SectionHead
            n="04.3"
            label="Questions"
            title={
              <>
                The practical <em>details.</em>
              </>
            }
          />
          <div className="accordion">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <div className="accordion__body">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
