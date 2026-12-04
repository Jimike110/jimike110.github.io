import type { Achievement, LeadershipEntry } from "./types";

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
    title: "StudRussia national winner",
    detail: "All-Russian winner in the StudRussia competition among students.",
    verified: true,
  },
  {
    title: "MISIS national final — first place, Global Compassion",
    detail:
      "National final at MISIS University, first place in the Global Compassion track.",
    verified: false,
  },
  {
    title: "Two-time best student laureate, ITMO University",
    detail: "Faculty stage of ITMO’s “Shining of ITMO” award.",
    verified: true,
  },
  {
    title: "Yandex University Battle semifinalist",
    detail: "Semifinalist in the Yandex University Battle.",
    verified: true,
  },
  {
    title: "3rd position Sber X ITMO X Prosto hackathon",
    detail: "48 hours of non-stop coding to come up with an MVP.",
    verified: true,
  },
  {
    title: "CHIZ “Диалог культур” award",
    detail: "Award at the “Dialogue of Cultures” project.",
    verified: false,
  },
];

export const leadership: LeadershipEntry[] = [
  {
    role: "President",
    org: "Association of Nigerian Students and Scholars in Russia, Saint Petersburg",
    period: "Present",
  },
  {
    role: "Student integration and community activities",
    org: "ITMO University",
  },
  {
    role: "Regular Volunteer",
    org: "2023 - Present",
  },
];
