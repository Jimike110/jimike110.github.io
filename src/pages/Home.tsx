import { Link } from "react-router-dom";
import { Book } from "../components/book/Book";
import { ArrowLink } from "../components/ui/ArrowLink";
import { Reveal } from "../components/ui/Reveal";
import { SectionHead } from "../components/ui/SectionHead";
import { notes } from "../content/notes";
import { person } from "../content/person";
import { projects } from "../content/projects";
import { services } from "../content/services";
import { experience, experienceDuration } from "../content/experience";
import { usePageMeta } from "../hooks/usePageMeta";
import Portrait from "../components/portrait/Portrait";

const tools = [
  "React",
  "TypeScript",
  "Go",
  "PostgreSQL",
  "Node.js",
  "Vite",
  "Tailwind CSS",
  "Docker",
  "Expo",
  "Supabase",
  "Playwright",
  "Git",
];

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      width="14"
      height="14"
      aria-hidden="true"
    >
      <path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Home() {
  usePageMeta(
    "Michael Oladoye — Software Engineer",
    `Michael Oladoye is a software engineer with ${experienceDuration}+ years of experience across production frontend and full-stack development, working with React, TypeScript, Node.js, Go and PostgreSQL.`
  );

  return (
    <main id="main">
      <Book />

      <section className="section" id="work">
        <div className="shell">
          <SectionHead
            n="01"
            label="Selected work"
            title={
              <>
                Six projects, <em>one thread.</em>
              </>
            }
            aside={
              <p>
                Product engineering, full-stack systems, mobile and production
                frontend work. Each project starts with a real problem, not a
                template.
              </p>
            }
          />

          <div>
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.04}>
                <Link
                  className="work-row"
                  to={`/work/${project.slug}`}
                  data-cursor="Read"
                >
                  <span className="work-row__num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="work-row__title">{project.title}</span>
                  <span className="work-row__cat">{project.category}</span>
                  <span className="work-row__year">{project.year}</span>
                  <span className="work-row__arrow">
                    <Arrow />
                  </span>
                  <span className="work-row__summary">{project.summary}</span>
                </Link>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: 30 }}>
            <ArrowLink href="/work">View the full index</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section section--paper" id="about">
        <div className="shell">
          <SectionHead
            n="02"
            label="About"
            title={
              <>
                A Nigerian engineer, <em>built in Russia.</em>
              </>
            }
            aside={
              <p>
                Ibadan → Saint Petersburg. Two languages, one long education,
                and a habit of building the thing I want to understand.
              </p>
            }
          />

          <div className="about-intro">
            <Portrait />
            <Reveal delay={0.08}>
              <div className="about-intro__text">
                <p>
                  I’m <strong>Michael Oladoye</strong>, a software engineer from
                  Nigeria with more than three years of professional experience
                  building web products. I’m currently completing a degree in
                  Informatics and Computer Engineering at ITMO University in
                  Saint Petersburg.
                </p>
                <p>
                  My work sits between product and engineering. I care about how
                  a screen feels, but I care more about whether the system
                  behind it makes sense: the state, the API, the permissions and
                  the decisions that are hard to reverse.
                </p>
                <p>
                  I worked as a Full-stack Developer at Jimike Codes from March
                  2024 to January 2026, then joined Avito as a Software
                  Developer, contributing to production communication products
                  and frontend architecture.
                </p>
                <div style={{ marginTop: 26 }}>
                  <ArrowLink href="/about">Read the longer story</ArrowLink>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="stats" style={{ marginTop: 54 }}>
            <div>
              <div className="stat__value">02</div>
              <div className="stat__label">Countries</div>
            </div>
            <div>
              <div className="stat__value">06</div>
              <div className="stat__label">Selected projects</div>
            </div>
            <div>
              <div className="stat__value">{experienceDuration}+</div>
              <div className="stat__label">Years building software</div>
            </div>
            <div>
              <div className="stat__value">2028</div>
              <div className="stat__label">Expected graduation</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="shell">
          <SectionHead
            n="03"
            label="Experience"
            title={
              <>
                From full-stack builds <em>to production.</em>
              </>
            }
            aside={
              <p>
                More than three years across full-stack product delivery,
                frontend engineering and production systems.
              </p>
            }
          />

          <div className="timeline">
            {experience.slice(0, 3).map((entry) => (
              <Reveal key={entry.role}>
                <div className="timeline__item">
                  <div className="timeline__date">{entry.period}</div>
                  <div>
                    <h3 className="timeline__role">{entry.role}</h3>
                    <div className="timeline__org">{entry.org}</div>
                    <div className="timeline__body">{entry.summary}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: 30 }}>
            <ArrowLink href="/experience">The full experience</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section section--paper" id="services">
        <div className="shell">
          <SectionHead
            n="04"
            label="Services"
            title={
              <>
                What I can <em>build with you.</em>
              </>
            }
            aside={
              <p>
                No agency language. Clear capabilities, a defined scope and an
                honest handover.
              </p>
            }
          />

          <div className="service-list">
            {services.slice(0, 4).map((service) => (
              <Reveal key={service.n}>
                <div className="service-row">
                  <div className="service-row__n">{service.n}</div>
                  <h3>{service.title}</h3>
                  <div>
                    <p className="service-row__desc">{service.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: 30 }}>
            <ArrowLink href="/services">Services and process</ArrowLink>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...tools, ...tools].map((tool, index) => (
            <span className="marquee__item" key={`${tool}-${index}`}>
              {tool}
              <span className="marquee__dot" />
            </span>
          ))}
        </div>
      </div>

      <section className="section" id="notes">
        <div className="shell">
          <SectionHead
            n="05"
            label="Notes"
            title={
              <>
                Thinking <em>in public.</em>
              </>
            }
            aside={
              <p>
                Occasional writing about production frontend, learning Go and
                building for real businesses. Drafts are in progress.
              </p>
            }
          />

          <div className="empty-state">
            <h3>Notes are being written.</h3>
            <p>
              There are no published articles yet. The first three are in
              progress and will appear here when they are ready, not before.
            </p>
            <ul>
              {notes.map((note) => (
                <li key={note.slug}>
                  {note.title} — <span className="muted">{note.category}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 8 }}>
              <ArrowLink href="/notes">Visit the notes index</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <div className="rule" style={{ marginBottom: 26 }} />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: 20,
              alignItems: "baseline",
            }}
          >
            <p className="label muted">Currently in {person.location}</p>
            <a className="arrow-link" href={`mailto:${person.email}`}>
              {person.email}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
