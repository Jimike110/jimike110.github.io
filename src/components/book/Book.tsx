import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { person } from "../../content/person";
import { featuredProjects as projects } from "../../content/projects";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { resumeHref } from "../../i18n/locale";
import { ProjectVisual } from "../ui/ProjectVisual";
import { STRIPS, useBookMotion } from "./useBookMotion";

const number = (value: number) => String(value).padStart(2, "0");
const names = projects.map(project => project.shortTitle ?? project.title);
const headlines = projects.map(project => project.confidential ? project.title : project.subtitle);
const labels = ["Cover", "Contents", ...names, "Contact"];
const last = labels.length - 1;
const years = "2023 — 2026";

function Cover() {
  return (
    <div className="book-cover">
      <div><span>{person.mark}</span><span>Portfolio</span></div>
      <div>
        <h1>{person.firstName}<em>{person.lastName}</em></h1>
        <p>{person.role}, {years}</p>
      </div>
      <div><span>Saint Petersburg</span><span>Vol. 01</span></div>
    </div>
  );
}

function Headline() {
  const [lead, ...end] = person.tagline.split(", ");
  return <>{lead}{end.length > 0 && <>, <em>{end.join(", ")}</em></>}</>;
}

function Page({ label, detail, page, children }: {
  label: string;
  detail: string;
  page: number;
  children: ReactNode;
}) {
  return (
    <div className="book-page">
      <div className="book-folio"><span>{label}</span><span>{detail}</span></div>
      {children}
      <span className="book-number">{number(page)}</span>
    </div>
  );
}

function Story({ index }: { index: number }) {
  const project = projects[index];
  return (
    <Page label={`${number(index + 1)} — ${names[index]}`} detail={project.year} page={4 + 2 * index}>
      <span className="book-chip">{project.category}</span>
      <h3>{headlines[index]}</h3>
      <p>{project.summary}</p>
      <dl className="book-meta">
        <div><dt>Role</dt><dd>{project.role}</dd></div>
        {project.duration && <div><dt>Time</dt><dd>{project.duration}</dd></div>}
      </dl>
      <div className="book-tags">{project.stack.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
      <CaseLink index={index} />
    </Page>
  );
}

function CaseLink({ index }: { index: number }) {
  return <Link className="book-link" to={`/work/${projects[index].slug}`}>Read the case study ↗</Link>;
}

function LeftPage({ spread }: { spread: number }) {
  if (spread === 0) return null;
  if (spread === 1) return (
    <Page label={person.mark} detail="Saint Petersburg" page={2}>
      <span className="book-status">{person.availability}</span>
      <h2><Headline /></h2>
      <p>{person.name} — {person.role}</p>
      <div className="book-tags">
        {["React", "TypeScript", "Go", "PostgreSQL"].map(tag => <span key={tag}>{tag}</span>)}
      </div>
    </Page>
  );
  if (spread === last) return (
    <Page label="About" detail={person.name} page={spread * 2}>
      <img className="book-portrait" src={`/${person.portrait}`} alt={person.name} />
      <p>{person.role} from {person.origin}, studying at {person.university} in {person.location}.</p>
      <div className="book-actions"><Link to="/about">About ↗</Link><Link to="/experience">Experience ↗</Link></div>
    </Page>
  );
  return <Story index={spread - 2} />;
}

type Jump = (index: number) => void;

function RightPage({ spread, jump }: { spread: number; jump?: Jump }) {
  if (spread === 0) return <Cover />;
  if (spread === 1) return (
    <Page label="Contents" detail={years} page={3}>
      <h2 className="book-index-title">Selected <em>work</em></h2>
      <ol className="book-index">
        {projects.map((project, i) => (
          <li key={project.slug}>
            <a href={`/work/${project.slug}`} onClick={event => {
              if (!jump || event.metaKey || event.ctrlKey || event.shiftKey) return;
              event.preventDefault();
              jump(i + 2);
            }}>
              <b>{number(i + 1)}</b>{names[i]}<i /><span>p. {number(4 + 2 * i)}</span>
            </a>
          </li>
        ))}
      </ol>
    </Page>
  );
  if (spread === last) return (
    <Page label="Contact" detail="The next chapter" page={spread * 2 + 1}>
      <h2>Have a problem <em>worth solving?</em></h2>
      <a className="book-mail" href={`mailto:${person.email}`}>{person.email}</a>
      <div className="book-actions">
        <Link to="/contact">Let’s talk ↗</Link>
        <Link to={resumeHref()}>Résumé ↗</Link>
      </div>
    </Page>
  );
  const index = spread - 2;
  const project = projects[index];
  return (
    <Page label={project.category} detail={`${number(index + 1)} / ${number(projects.length)}`} page={spread * 2 + 1}>
      <div className="book-plate">
        <ProjectVisual project={project} variant="book" index={index} />
      </div>
      <div className="book-credit"><span>{names[index]}, {project.year}</span>{project.category}</div>
    </Page>
  );
}

function Caption({ active }: { active: number }) {
  const project = projects[active - 2];
  return (
    <div className="book-caption">
      <div key={active}>
        <small>{active === 0 ? "Vol. 01 — Saint Petersburg" : labels[active]}</small>
        <h3>
          {active === 0 && <Headline />}
          {active === 1 && <>{projects.length} projects, <em>{years}.</em></>}
          {project && headlines[active - 2]}
          {active === last && <>Have a problem <em>worth solving?</em></>}
        </h3>
        {project && <CaseLink index={active - 2} />}
        {active === last && <Link className="book-link" to="/about">About {person.firstName} ↗</Link>}
      </div>
    </div>
  );
}

// Each joint inherits the previous joint's rotation. Only the moving sheet is
// sliced. At rest the pages are ordinary, selectable HTML with working links.
function TurningSheet({ index }: { index: number }) {
  let child: ReactNode = null;
  for (let i = STRIPS - 1; i >= 0; i--) {
    child = (
      <div className="book-strip" style={{ "--i": i } as CSSProperties}>
        <div className="book-face book-front">
          <div className="book-surface"><RightPage spread={index} /></div>
        </div>
        <div className="book-face book-back">
          <div className="book-surface"><LeftPage spread={index + 1} /></div>
        </div>
        {child}
      </div>
    );
  }
  return <div className="book-sheet" aria-hidden="true" inert>{child}</div>;
}

function Entrance() {
  const overlay = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = overlay.current!;
    let seen = false;
    try {
      seen = sessionStorage.getItem("book-seen") === "yes";
    } catch { /* Storage can be disabled in private browsing. */ }
    const counter = node.querySelector("b")!;
    // Responsive previews load at their layout width. Avoid fetching full case-study images here.
    const assets = [`/${person.portrait}`, ...projects.flatMap(p =>
      p.previewWidths?.length ? [] : p.coverSet ?? p.portraitCover ?? p.cover ?? []
    )];
    let loaded = 0;
    const images = assets.map(src => {
      const image = new Image();
      image.onload = image.onerror = () => { loaded++; };
      image.src = src;
      return image;
    });
    const start = performance.now();
    const duration = seen ? 300 : 1300;
    node.toggleAttribute("data-quick", seen);
    let request = 0;
    let timer = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const done = (t === 1 && loaded === assets.length) || elapsed > 4000;
      const percent = done ? 100 : Math.floor(100 * Math.min(t, t * 0.7 + 0.3 * loaded / assets.length));
      counter.textContent = number(percent);
      node.style.setProperty("--loaded", percent + "%");
      if (!done) {
        request = requestAnimationFrame(tick);
        return;
      }
      timer = window.setTimeout(() => {
        node.setAttribute("data-ready", "");
        try { sessionStorage.setItem("book-seen", "yes"); } catch { /* Optional. */ }
      }, 250);
    };
    request = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(request);
      clearTimeout(timer);
      images.forEach(image => { image.onload = image.onerror = null; });
    };
  }, []);
  return (
    <div className="book-load" ref={overlay} aria-hidden="true">
      <span>Vol. 01 — {person.name}</span><b>00</b><i />
    </div>
  );
}

function AnimatedBook() {
  const { root, index, active, turning, jump } = useBookMotion(last);
  const right = index + Number(turning);
  return (
    <section className="book-section" ref={root} aria-label="Portfolio book"
      style={{ height: `${(last + 1) * 100}svh`, "--strips": STRIPS } as CSSProperties}>
      <div className="book-sticky">
        <Entrance />
        <div className="book-stage"
          onPointerMove={event => {
            if (event.pointerType !== "mouse") return;
            const stage = event.currentTarget;
            const bounds = stage.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width;
            const y = (event.clientY - bounds.top) / bounds.height;
            stage.style.setProperty("--ry", `${6 * (x - 0.5)}deg`);
            stage.style.setProperty("--rx", `${5 * (0.5 - y)}deg`);
            stage.style.setProperty("--foil-x", `${20 + 60 * x}%`);
            stage.style.setProperty("--light-x", `${100 * x}%`);
            stage.style.setProperty("--light-y", `${100 * y}%`);
          }}
          onPointerLeave={({ currentTarget }) => {
            currentTarget.style.removeProperty("--ry");
            currentTarget.style.removeProperty("--rx");
          }}>
          <div className="book" data-closed={active === 0}
            style={{ "--left-stack": 1 + Math.max(0, index - 1) / 2,
              "--right-stack": 1 + (last - Math.max(1, index)) / 2 } as CSSProperties}>
            <div className="book-shadow" />
            <div className="book-ribbon" />
            <div className="book-spread" onClick={event => {
              const target = event.target as HTMLElement;
              if (target.closest("a,button") || window.getSelection()?.toString()) return;
              jump(target.closest(".book-left") ? index - 1 : index + 1);
            }}>
              {index > 0 && <div className="book-side book-left" data-cursor="Back">
                <LeftPage spread={index} />
              </div>}
              <div className="book-side book-right" inert={turning}
                data-cursor={index === 0 ? "Open" : index === last ? undefined : "Turn"}>
                <RightPage spread={right} jump={jump} />
              </div>
              {turning && <TurningSheet index={index} />}
              <div className="book-cast" />
            </div>
          </div>
        </div>
        <Caption active={active} />
        <nav className="book-rail" aria-label="Book chapters" inert={active === 0}>
          {labels.map((label, i) => (
            <button key={label} type="button" aria-current={i === active ? "page" : undefined}
              onClick={() => jump(i)}>{label.length > 16 ? label.split(" ")[0] : label}</button>
          ))}
        </nav>
        <div className="book-cue" aria-hidden="true">Scroll to open ↓</div>
      </div>
    </section>
  );
}

export function Book() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  if (!reduced) return <AnimatedBook />;
  return (
    <section className="book-reader" aria-label="Portfolio book">
      {labels.map((label, index) => (
        <div key={label}>
          <LeftPage spread={index} />
          <RightPage spread={index} />
        </div>
      ))}
    </section>
  );
}
