export type ProjectCategory =
  | 'Product engineering'
  | 'Full-stack'
  | 'Frontend'
  | 'Mobile'
  | 'Hackathon'
  | 'Professional'

export interface ProjectLink {
  label: string
  href: string
}

export interface GalleryItem {
  src: string
  alt: string
  caption?: string
}

export interface Decision {
  title: string
  body: string
}

export interface Challenge {
  title: string
  body: string
}

export interface Project {
  slug: string
  title: string
  /** Compact name for the book and homepage index. */
  shortTitle?: string
  subtitle: string
  category: ProjectCategory
  year: string
  role: string
  team?: string
  duration?: string
  stack: string[]
  cover?: string
  coverAlt?: string
  /** Available widths of the project's preview-{width}.webp thumbnails. */
  previewWidths?: number[]
  portraitCover?: string
  portraitAlt?: string
  /** How the cover should be framed: a tall phone screen, a wide crop, a square artefact, or a typographic plate. */
  coverFit?: 'phone' | 'wide' | 'square' | 'plate'
  /** Optional set of phone screens shown together as a triptych cover. */
  coverSet?: string[]
  gallery?: GalleryItem[]
  galleryFit?: 'phone' | 'wide'
  summary: string
  overview: string
  problem: string
  constraints: string[]
  approach: string[]
  technicalDecisions: Decision[]
  implementation: string[]
  challenges: Challenge[]
  results: string[]
  lessons: string[]
  links?: ProjectLink[]
  confidential?: boolean
  status?: string
  featured: boolean
  resumeDisplay?: boolean
}

export interface ExperienceEntry {
  /** Stable id used by the résumé translation pipeline. */
  id: string
  period: string
  resumePeriod?: string
  /** ISO month (`YYYY-MM`) of the start; used for locale-aware date formatting. */
  start?: string
  /** ISO month (`YYYY-MM`) of the end; omit together with `current` for ongoing roles. */
  end?: string
  current?: boolean
  role: string
  org: string
  location?: string
  summary: string
  bullets?: string[]
  tags?: string[]
}

export interface Achievement {
  title: string
  detail: string
  year?: string
  verified: boolean
}

export interface LeadershipEntry {
  role: string
  org: string
  period?: string
}

export interface Service {
  n: string
  title: string
  description: string
  deliverables: string[]
}

export interface Note {
  slug: string
  title: string
  date: string
  category: string
  excerpt: string
  readingTime: string
  status: 'draft' | 'published'
  body?: string[]
}

export interface Chapter {
  n: string
  label: string
  short: string
  href: string
  page: number
  description: string
}

export interface ArchiveProject {
  slug: string
  title: string
  category: string
  year: string
  summary: string
  image?: string
  href: string
}
