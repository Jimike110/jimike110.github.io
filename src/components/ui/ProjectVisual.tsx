import type { Project } from '../../content/types'

type Variant = 'card' | 'book' | 'case'

interface ProjectVisualProps {
  project: Project
  variant?: Variant
  index?: number
}

function Motif({ slug }: { slug: string }) {
  if (slug === 'smart-parking') {
    return (
      <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={22 + col * 54}
              y={34 + row * 48}
              width="42"
              height="36"
              rx="2"
              stroke="currentColor"
              strokeWidth="1"
              opacity={row === 1 && col === 2 ? 1 : 0.32}
              fill={row === 1 && col === 2 ? 'currentColor' : 'none'}
              fillOpacity={row === 1 && col === 2 ? 0.18 : 0}
            />
          )),
        )}
      </svg>
    )
  }

  if (slug === 'bankify') {
    return (
      <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="10" opacity="0.2" strokeDasharray="70 26" transform="rotate(-90 100 100)" />
        <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="10" opacity="0.55" strokeDasharray="46 50" strokeDashoffset="-74" transform="rotate(-90 100 100)" />
        <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="10" opacity="0.85" strokeDasharray="30 66" strokeDashoffset="-124" transform="rotate(-90 100 100)" />
        <path d="M76 100l16 16 32-34" stroke="currentColor" strokeWidth="2" opacity="0.7" />
      </svg>
    )
  }

  if (slug === 'kamchatka') {
    return (
      <svg viewBox="0 0 240 160" fill="none" aria-hidden="true">
        <path d="M0 150 58 76l26 28 34-54 40 62 22-24 60 62" stroke="currentColor" strokeWidth="1" opacity="0.45" />
        <path d="M0 158 48 108l30 22 38-38 34 30 26-18 64 46" stroke="currentColor" strokeWidth="1" opacity="0.24" />
        <path d="M92 104 118 50l26 54" fill="currentColor" opacity="0.1" />
        <circle cx="180" cy="42" r="14" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="60" cy="140" r="4" fill="currentColor" />
      <path d="M60 108a32 32 0 0 1 32 32" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <path d="M60 76a64 64 0 0 1 64 64" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <path d="M60 44a96 96 0 0 1 96 96" stroke="currentColor" strokeWidth="1" opacity="0.22" />
    </svg>
  )
}

export function ProjectVisual({ project, variant = 'card', index = 0 }: ProjectVisualProps) {
  const fit = project.coverFit ?? (project.cover ? 'wide' : 'plate')
  const tone =
    { 'smart-parking': 'ink', bankify: 'blue', kamchatka: 'forest', avito: 'wine' }[project.slug] ?? 'wine'
  const className = `pv pv--${variant} pv--${fit} pv--tone-${tone}`

  if (project.coverSet?.length) {
    return (
      <div className={`${className} pv--set`}>
        <div className="pv__phones">
          {project.coverSet.map((src, position) => (
            <img
              key={src}
              src={src}
              alt={
                position === 1
                  ? (project.coverAlt ?? `${project.title} app screen`)
                  : `${project.title} app screen ${position + 1}`
              }
              loading={variant === 'case' ? 'eager' : 'lazy'}
            />
          ))}
        </div>
      </div>
    )
  }

  if (fit === 'plate' || !project.cover) {
    return (
      <div className={`${className} pv--plate`}>
        <div className="pv__plate">
          <div className="pv__plate-top">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
          <div className="pv__motif">
            <Motif slug={project.slug} />
          </div>
          <div className="pv__plate-bottom">
            <span className="pv__plate-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="pv__plate-title">{project.title}</span>
          </div>
          {project.confidential ? <span className="pv__plate-tag">Confidential</span> : null}
        </div>
      </div>
    )
  }

  const portrait = variant === 'book' && !!project.portraitCover
  const widths = variant !== 'case' && !portrait ? project.previewWidths : undefined
  const preview = (width: number) => `/assets/projects/${project.slug}/preview-${width}.webp`
  // Leave extra pixels for the book's perspective and the rotating hover card.
  const sizes = variant === 'book'
    ? '(width < 760px) min(92vw, 55svh), min(52vw, 70svh, 640px)'
    : 'auto, 640px'
  return (
    <div className={className}>
      <img
        src={widths?.length ? preview(widths[0]) : portrait ? project.portraitCover : project.cover}
        srcSet={widths?.map(width => `${preview(width)} ${width}w`).join(', ')}
        sizes={widths ? sizes : undefined}
        alt={(portrait ? project.portraitAlt : project.coverAlt) ?? project.title}
        loading={variant === 'case' ? 'eager' : 'lazy'}
      />
    </div>
  )
}
