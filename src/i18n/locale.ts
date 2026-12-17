/**
 * Résumé locale plumbing.
 *
 * The résumé exists in two languages at two routes: `/resume` (English) and
 * `/ru/resume` (Russian). The URL is the source of truth; the switcher just
 * navigates between them. The last language used is remembered so nav links
 * open the version the visitor was reading.
 */

export type Locale = "en" | "ru";

export const RESUME_PATHS: Record<Locale, string> = {
  en: "/resume",
  ru: "/ru/resume",
};

const STORAGE_KEY = "resume.locale";

/** Where "Résumé" links should go, honouring the last language used. */
export function resumeHref(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "ru"
      ? RESUME_PATHS.ru
      : RESUME_PATHS.en;
  } catch {
    return RESUME_PATHS.en;
  }
}

export function rememberResumeLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    /* private mode — the URL still carries the language */
  }
}
