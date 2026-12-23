import { useRef, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { featuredProjects as projects } from "../content/projects";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { ProjectVisual } from "./ui/ProjectVisual";
import "../styles/project-index.css";

const counts = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six",
  "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
];

function Arrow() {
  return (
    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function IndexHeading() {
  const count = counts[projects.length] ?? String(projects.length);
  return (
    <header className="project-index__head">
      <div>
        <p>Chapter 01 — The index</p>
        <h2 data-reveal id="project-index-title">
          <span>{count}</span>{" "}
          <span>{projects.length === 1 ? "project," : "projects,"}</span>{" "}
          <em><span>one</span> <span>at</span> <span>a</span> <span>time.</span></em>
        </h2>
      </div>
      <Link className="project-index__all" to="/work"><span>All work</span><Arrow /></Link>
    </header>
  );
}

function ConfidentialLabel() {
  return (
    <span className="project-index__private">
      <svg aria-hidden="true" width="11" height="11" viewBox="0 0 16 16"
        fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="2.5" y="7" width="11" height="8" rx="2" />
        <path d="M5 7V4a3 3 0 0 1 6 0v3" />
      </svg>
      Confidential
    </span>
  );
}

export function ProjectIndex() {
  const canPreview = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  );
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  function movePreview(event: PointerEvent) {
    if (!preview.current || event.pointerType !== "mouse") return;
    preview.current.style.translate = `${event.clientX}px ${event.clientY}px`;
  }

  return (
    <section className="project-index" id="work" aria-labelledby="project-index-title">
      <div className="project-index__inner">
        <IndexHeading />
        <ol onPointerLeave={() => setActive(null)} onPointerMove={movePreview}
          onFocus={() => setActive(null)}>
          {projects.map((project, index) => (
            <li key={project.slug}>
              <Link
                className="project-index__row"
                to={`/work/${project.slug}`}
                data-cursor="View"
                onPointerEnter={event => {
                  if (canPreview && event.pointerType === "mouse") {
                    movePreview(event);
                    setActive(index);
                  }
                }}
              >
                <span className="project-index__number">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <span className="project-index__name">{project.shortTitle ?? project.title}</span>
                  <span className="project-index__subtitle">
                    {project.confidential ? project.title : project.subtitle}
                    {project.confidential && <ConfidentialLabel />}
                  </span>
                </span>
                <span className="project-index__badge">{project.category}</span>
                <span className="project-index__year">{project.year}</span>
                <span className="project-index__arrow"><Arrow /></span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
      {canPreview && createPortal(
        <div ref={preview} className="index-preview" aria-hidden="true" data-visible={active !== null}>
          {projects.map((project, index) => (
            <div key={project.slug} data-selected={active === index}>
              <ProjectVisual project={project} index={index} variant="book" />
            </div>
          ))}
        </div>,
        document.body
      )}
    </section>
  );
}
