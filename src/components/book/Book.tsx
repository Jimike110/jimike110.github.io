import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { chapters } from "../../content/chapters";
import { person } from "../../content/person";
import { projects } from "../../content/projects";
import { ProjectVisual } from "../ui/ProjectVisual";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { scrollToY } from "../../lib/scroll";
import { experienceDuration } from "../../content/experience";

const PAGE_COUNT = 2 + projects.length + 4;
const LEAVES = PAGE_COUNT / 2;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const railItems = [
  { label: "Cover", page: 0 },
  { label: "Contents", page: 1 },
  { label: "Selected work", page: 2 },
  { label: "About", page: 8 },
  { label: "Experience", page: 9 },
  { label: "Contact", page: 10 },
];

function CoverPage() {
  return (
    <div className="page page--cover">
      <div className="cover">
        <div className="cover__frame">
          <div className="cover__top">
            <span>Jimike · Vol. 01</span>
            <span>{new Date().getFullYear()}</span>
          </div>
          <div>
            <h1 className="cover__title">
              Michael
              <em>Oladoye</em>
            </h1>
            <p className="cover__role">Software Engineer</p>
            <div className="cover__rule" />
            <p className="cover__statement">
              Building thoughtful products, one problem at a time.
            </p>
          </div>
          <div className="cover__bottom">
            <div>Saint Petersburg</div>
            <div className="cover__seal" aria-hidden="true">
              MO
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentsPage() {
  return (
    <div className="page">
      <header className="page__head">
        <span className="accent">Contents</span>
        <span>Vol. 01</span>
      </header>
      <div className="page__body">
        <h2 className="toc__title">
          Seven chapters,
          <br />
          <em className="em">one engineer.</em>
        </h2>
        <p className="toc__sub">Saint Petersburg · 2026</p>
        <div className="toc">
          {chapters.map((chapter) => (
            <Link className="toc__row" to={chapter.href} key={chapter.href}>
              <span className="toc__n">{chapter.n}</span>
              <span className="toc__label">{chapter.label}</span>
              <span className="toc__dots" aria-hidden="true" />
              <span className="toc__page">
                {String(chapter.page).padStart(2, "0")}
              </span>
            </Link>
          ))}
        </div>
      </div>
      <footer className="page__foot">
        <span>01</span>
        <span>Michael Oladoye</span>
      </footer>
    </div>
  );
}

function ProjectPage({ index }: { index: number }) {
  const project = projects[index];
  const pageNumber = String(index + 2).padStart(2, "0");

  return (
    <div className="page">
      <header className="page__head">
        <span className="accent">Selected work</span>
        <span>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </span>
      </header>
      <div className="page__body">
        <div className="bp__media">
          <ProjectVisual project={project} variant="book" index={index} />
        </div>
        <div className="bp__meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h3 className="bp__title">{project.title}</h3>
        <p className="bp__summary">{project.summary}</p>
        <div className="bp__foot">
          <div className="bp__tags">
            {project.stack.slice(0, 3).map((item) => (
              <span className="bp__tag" key={item}>
                {item}
              </span>
            ))}
          </div>
          <Link
            className="bp__link"
            to={`/work/${project.slug}`}
            data-cursor="Read"
          >
            Read case study
          </Link>
        </div>
      </div>
      <footer className="page__foot">
        <span>{pageNumber}</span>
        <span>Michael Oladoye</span>
      </footer>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="page">
      <header className="page__head">
        <span className="accent">About</span>
        <span>08</span>
      </header>
      <div className="page__body">
        <span className="bk-label">A short version</span>
        <h2 className="bk-title">
          From Ibadan to <em>Saint Petersburg.</em>
        </h2>
        <p className="bk-copy">
          I’m a software engineer from Nigeria, studying Informatics and
          Computer Engineering at ITMO University. I care about how a product
          works as a whole: the interface, the data behind it and the decisions
          that connect them.
        </p>
        <p className="bk-copy">
          I’ve spent more than three years building software: first frontend
          systems, then full-stack products, and most recently production
          software at Avito. I keep learning, and I take the craft seriously.
        </p>
        <div className="bk-stats">
          <div>
            <div className="bk-stat__v">02</div>
            <div className="bk-stat__l">Countries</div>
          </div>
          <div>
            <div className="bk-stat__v">06</div>
            <div className="bk-stat__l">Projects</div>
          </div>
          <div>
            <div className="bk-stat__v">{experienceDuration}+</div>
            <div className="bk-stat__l">Years building</div>
          </div>
        </div>
      </div>
      <footer className="page__foot">
        <span>08</span>
        <span>Michael Oladoye</span>
      </footer>
    </div>
  );
}

function ExperiencePage() {
  return (
    <div className="page">
      <header className="page__head">
        <span className="accent">Experience</span>
        <span>09</span>
      </header>
      <div className="page__body">
        <span className="bk-label">Where I’ve worked</span>
        <h2 className="bk-title">
          The <em>timeline.</em>
        </h2>
        <div className="bk-timeline">
          <div className="bk-tl">
            <span className="bk-tl__date">Nov ’26 — Present</span>
            <div>
              <div className="bk-tl__role">Full-stack Software Engineer</div>
              <div className="bk-tl__org">CodeX</div>
            </div>
          </div>
          <div className="bk-tl">
            <span className="bk-tl__date">Jan — Oct ’26</span>
            <div>
              <div className="bk-tl__role">Software Engineer</div>
              <div className="bk-tl__org">Avito</div>
            </div>
          </div>
          <div className="bk-tl">
            <span className="bk-tl__date">Mar ’24 — Jan ’26</span>
            <div>
              <div className="bk-tl__role">Full-stack Developer</div>
              <div className="bk-tl__org">Jimike Codes</div>
            </div>
          </div>
          <div className="bk-tl">
            <span className="bk-tl__date">Aug ’23 — Mar ’24</span>
            <div>
              <div className="bk-tl__role">Frontend Developer Intern</div>
              <div className="bk-tl__org">SkailleUp</div>
            </div>
          </div>
        </div>
      </div>
      <footer className="page__foot">
        <span>09</span>
        <span>Michael Oladoye</span>
      </footer>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="page">
      <header className="page__head">
        <span className="accent">Contact</span>
        <span>10</span>
      </header>
      <div className="page__body">
        <span className="bk-label">The next chapter</span>
        <h2 className="bk-title">
          Have a problem <em>worth solving?</em>
        </h2>
        <p className="bk-copy">
          A product to build, a team to join, or an engineering challenge that
          needs a thoughtful pair of hands. I’d like to hear about it.
        </p>
        <a className="bk-contact__mail" href={`mailto:${person.email}`}>
          {person.email}
        </a>
        <div className="bk-links">
          <a href={person.github} target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <a href={person.linkedin} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
          <a href={person.telegram} target="_blank" rel="noreferrer noopener">
            Telegram
          </a>
        </div>
      </div>
      <footer className="page__foot">
        <span>10</span>
        <span>Saint Petersburg · 2026</span>
      </footer>
    </div>
  );
}

function ColophonPage() {
  return (
    <div className="page">
      <div className="colophon">
        <div className="colophon__mark">MO</div>
        <div className="colophon__title">End of Vol. 01</div>
        <p className="colophon__copy">
          Set in Newsreader and Inter Tight
          <br />
          Built with React, TypeScript and Vite
          <br />© 2026 Michael Oladoye
        </p>
      </div>
    </div>
  );
}

const pages = [
  { key: "cover", label: "Cover", node: <CoverPage /> },
  { key: "contents", label: "Contents", node: <ContentsPage /> },
  ...projects.map((project, index) => ({
    key: project.slug,
    label: project.title,
    node: <ProjectPage index={index} />,
  })),
  { key: "about", label: "About", node: <AboutPage /> },
  { key: "experience", label: "Experience", node: <ExperiencePage /> },
  { key: "contact", label: "Contact", node: <ContactPage /> },
  { key: "colophon", label: "Colophon", node: <ColophonPage /> },
];

export function Book() {
  const isMobile = useMediaQuery("(max-width: 860px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const reader = isMobile || reducedMotion;

  const sectionRef = useRef<HTMLElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const leafRefs = useRef<Array<HTMLDivElement | null>>([]);
  const currentLeaf = useRef(0);
  const [activePage, setActivePage] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    if (reader) return;
    const section = sectionRef.current;
    const book = bookRef.current;
    if (!section || !book) return;

    let raf = 0;
    let current = 0;

    const update = () => {
      const total = section.offsetHeight - window.innerHeight;
      const top = section.getBoundingClientRect().top;
      const progress = clamp(total > 0 ? -top / total : 0, 0, 1);
      const target = progress * LEAVES;

      current += (target - current) * 0.16;
      if (Math.abs(target - current) < 0.0004) current = target;
      currentLeaf.current = current;

      book.style.setProperty("--p", progress.toFixed(4));
      section.style.setProperty("--p", progress.toFixed(4));

      for (let i = 0; i < leafRefs.current.length; i += 1) {
        const leaf = leafRefs.current[i];
        if (!leaf) continue;
        const local = clamp(current - i, 0, 1);
        const angle = -180 * easeInOutCubic(local);
        leaf.style.transform = `rotateY(${angle}deg)`;
        leaf.style.zIndex = angle < -90 ? String(200 + i) : String(200 - i);
      }

      const pageIndex = Math.min(PAGE_COUNT - 1, Math.round(current * 2));
      if (pageIndex !== activeRef.current) {
        activeRef.current = pageIndex;
        setActivePage(pageIndex);
      }

      raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [reader]);

  const goToLeaf = (leaf: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const total = section.offsetHeight - window.innerHeight;
    const progress = clamp(leaf / LEAVES, 0, 1);
    const top = section.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + progress * total);
  };

  const goToPage = (page: number) => {
    goToLeaf(page % 2 === 0 ? page / 2 : (page + 1) / 2);
  };

  useEffect(() => {
    if (reader) return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      if (
        event.key === "ArrowRight" ||
        event.key === "ArrowDown" ||
        event.key === "PageDown"
      ) {
        event.preventDefault();
        goToLeaf(Math.floor(currentLeaf.current) + 1);
      }
      if (
        event.key === "ArrowLeft" ||
        event.key === "ArrowUp" ||
        event.key === "PageUp"
      ) {
        event.preventDefault();
        goToLeaf(Math.ceil(currentLeaf.current) - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reader]);

  if (reader) {
    return (
      <section
        className="book-mobile"
        style={reducedMotion && !isMobile ? { display: "block" } : undefined}
      >
        <div className="book-mobile__intro">
          <span className="label muted">Vol. 01 · 2026</span>
          <h1>
            Michael
            <br />
            <em className="em">Oladoye</em>
          </h1>
          <p>{person.tagline}</p>
        </div>
        <div className="book-mobile__pages">
          {pages
            .filter((page) => page.key !== "cover")
            .map((page, index) => (
              <div key={page.key}>
                <div className="book-mobile__page">{page.node}</div>
                <div className="book-mobile__caption">
                  <span>{page.label}</span>
                  <span>
                    {String(index + 2).padStart(2, "0")} /{" "}
                    {String(PAGE_COUNT).padStart(2, "0")}
                  </span>
                </div>
              </div>
            ))}
        </div>
      </section>
    );
  }

  const activeLabel = pages[activePage]?.label ?? "Cover";
  const activeRail = railItems.reduce((best, item) =>
    Math.abs(item.page - activePage) < Math.abs(best.page - activePage)
      ? item
      : best
  );

  return (
    <section
      className="book-section"
      ref={sectionRef}
      style={{ height: `${100 + LEAVES * 78}vh` }}
      aria-label="Portfolio book"
    >
      <div className="book-sticky">
        <div
          className="book-stage"
          onClick={(event) => {
            const target = event.target as HTMLElement;
            if (target.closest("a, button")) return;
            const rect = event.currentTarget.getBoundingClientRect();
            const forward = event.clientX > rect.left + rect.width / 2;
            goToLeaf(Math.floor(currentLeaf.current) + (forward ? 1 : -1));
          }}
        >
          <div className="book" ref={bookRef}>
            <div className="book__shadow" aria-hidden="true" />
            <div className="book__under book__under--left" aria-hidden="true" />
            <div className="book__under book__under--right" aria-hidden="true">
              <span
                className="cover__seal"
                style={{ position: "absolute", right: 34, bottom: 34 }}
              >
                MO
              </span>
            </div>
            <div className="book__edge book__edge--left" aria-hidden="true" />
            <div className="book__edge book__edge--right" aria-hidden="true" />

            {Array.from({ length: LEAVES }).map((_, index) => {
              const front = pages[index * 2];
              const back = pages[index * 2 + 1];
              return (
                <div
                  className="leaf"
                  key={front?.key ?? index}
                  ref={(node) => {
                    leafRefs.current[index] = node;
                  }}
                >
                  <div className="leaf__face leaf__face--front">
                    {front?.node}
                  </div>
                  <div className="leaf__face leaf__face--back">
                    {back?.node}
                  </div>
                </div>
              );
            })}

            <div className="book__spine" aria-hidden="true" />
          </div>
        </div>

        <nav className="book-rail" aria-label="Book chapters">
          {railItems.map((item) => (
            <button
              type="button"
              key={item.label}
              className={`book-rail__item${
                activeRail.label === item.label ? " is-active" : ""
              }`}
              onClick={() => goToPage(item.page)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="book-caption">
          <span className="book-caption__num">
            {String(activePage + 1).padStart(2, "0")}
          </span>
          <span>{activeLabel}</span>
        </div>

        <div className="book-count">
          {String(activePage + 1).padStart(2, "0")} /{" "}
          {String(PAGE_COUNT).padStart(2, "0")}
        </div>

        <div className="book-cue" aria-hidden="true">
          <span>{activePage === 0 ? "Scroll to open" : "Turn the page"}</span>
          <span className="book-cue__line" />
        </div>

        <Link to="/work" className="sr-only">
          Skip the book and view selected work
        </Link>
      </div>
    </section>
  );
}
