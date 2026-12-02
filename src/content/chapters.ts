import type { Chapter } from './types'

export const chapters: Chapter[] = [
  {
    n: '01',
    label: 'Selected work',
    short: 'Work',
    href: '/work',
    page: 2,
    description: 'Six projects across product engineering, full-stack systems and mobile.',
  },
  {
    n: '02',
    label: 'About',
    short: 'About',
    href: '/about',
    page: 8,
    description: 'From Ibadan to Saint Petersburg, and the engineer in between.',
  },
  {
    n: '03',
    label: 'Experience',
    short: 'Experience',
    href: '/experience',
    page: 9,
    description: 'Avito, ITMO University and the year of learning Russian.',
  },
  {
    n: '04',
    label: 'Services',
    short: 'Services',
    href: '/services',
    page: 12,
    description: 'What I can build, and how I prefer to work.',
  },
  {
    n: '05',
    label: 'Notes',
    short: 'Notes',
    href: '/notes',
    page: 18,
    description: 'Writing about production frontend, Go and building for real businesses.',
  },
  {
    n: '06',
    label: 'Résumé',
    short: 'Résumé',
    href: '/resume',
    page: 24,
    description: 'The one-page version, ready to print.',
  },
  {
    n: '07',
    label: 'Contact',
    short: 'Contact',
    href: '/contact',
    page: 10,
    description: 'A problem worth solving, or a team worth joining.',
  },
]

export const navChapters = chapters
