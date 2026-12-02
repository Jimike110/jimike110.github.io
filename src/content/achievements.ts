import type { Achievement, LeadershipEntry } from './types'

/**
 * Recognition and leadership.
 *
 * `verified: false` means the detail came from Michael's brief but has not been
 * confirmed against a certificate or official result yet. Flip the flag once
 * confirmed; the UI marks unverified entries subtly rather than presenting them
 * as settled facts.
 */
export const achievements: Achievement[] = [
  {
    title: 'StudRussia regional winner',
    detail: 'Regional stage of the StudRussia student competition.',
    verified: false,
  },
  {
    title: 'MISIS national final — first place, Global Compassion',
    detail: 'National final at MISIS University, first place in the Global Compassion track.',
    verified: false,
  },
  {
    title: 'ITMO “Сияние ИТМО” faculty-stage winner',
    detail: 'Faculty stage of ITMO’s “Shining of ITMO” award.',
    verified: false,
  },
  {
    title: 'Yandex University Battle semifinalist',
    detail: 'Semifinalist in the Yandex University Battle.',
    verified: false,
  },
  {
    title: '“Добро без границ” laureate',
    detail: 'Laureate of the “Good Without Borders” programme.',
    verified: false,
  },
  {
    title: 'CHIZ “Диалог культур” award',
    detail: 'Award at the “Dialogue of Cultures” project.',
    verified: false,
  },
]

export const leadership: LeadershipEntry[] = [
  {
    role: 'President',
    org: 'Association of Nigerian Students and Scholars in Russia, Saint Petersburg',
    period: 'Present',
  },
  {
    role: 'Student integration and community activities',
    org: 'ITMO University',
  },
  {
    role: 'Volunteer',
    org: 'Tavrida.ART',
  },
  {
    role: 'Volunteer',
    org: 'St. Petersburg International Gas Forum',
  },
]

export const values = [
  {
    n: '01',
    title: 'Faith and family',
    body: 'The parts of life that keep everything else in proportion. They shape how I treat people and what I consider worth building.',
  },
  {
    n: '02',
    title: 'Service',
    body: 'I have spent time in student communities and volunteering. Technology is another way to be useful, not a separate world.',
  },
  {
    n: '03',
    title: 'Growth',
    body: 'I would rather be honest about what I do not know yet and learn it properly than pretend to be finished.',
  },
]
