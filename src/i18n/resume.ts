/**
 * The résumé view-model.
 *
 * `makeResume` builds the page from a single translator function `t`. The
 * runtime passes a translator backed by the Russian cache; the translation
 * scripts pass a recorder. One structure, two languages, no drift.
 *
 * Nothing numeric or date-shaped goes through `t`: dates are formatted with
 * `Intl` and plural forms follow Russian grammar rules (see `./format`).
 */

import { achievements, leadership } from "../content/achievements";
import { experience, experienceDuration } from "../content/experience";
import { person } from "../content/person";
import { projects } from "../content/projects";
import {
  languageLevels,
  recommendations,
  resumeCopy,
  skills,
} from "../content/resume";
import { cvRu } from "../content/i18n/cv.ru";
import { formatPeriodRu, pluralRu } from "./format";
import type { Locale } from "./locale";

/**
 * `id` is stable, `en` is the English source, `keep` marks proper nouns that
 * must never be sent to a translation engine.
 */
export type TFunc = (id: string, en: string, keep?: boolean) => string;

export interface ResumeSectionKey
  extends Record<
    | "skills"
    | "work"
    | "projects"
    | "education"
    | "recognitionLeadership"
    | "recommendations"
    | "languages"
    | "recognition"
    | "leadership",
    string
  > {}

export interface ResumeModel {
  locale: Locale;
  title: string;
  description: string;
  chapter: string;
  note: string;
  download: string;
  print: string;
  pdfMissing: string;
  languageLabel: string;
  name: string;
  roleLine: string;
  tz: string;
  email: string;
  github: string;
  linkedin: string;
  githubLabel: string;
  linkedinLabel: string;
  sections: ResumeSectionKey;
  skills: { title: string; items: string }[];
  experience: {
    date: string;
    role: string;
    org: string;
    location?: string;
    summary: string;
    bullets: string[];
  }[];
  projects: {
    title: string;
    href?: string;
    linkLabel?: string;
    summary: string;
  }[];
  education: { date?: string; degree: string; org: string };
  recognition: string;
  leadership: string;
  recommendations: { name: string; about: string; link: string }[];
  languages: { name: string; proficiency: string }[];
}

function makeResume(locale: Locale, t: TFunc): ResumeModel {
  const ru = locale === "ru";
  const years = experienceDuration;
  const duration = ru
    ? `${years}+ ${pluralRu(years, ["год", "года", "лет"])}`
    : `${years}+ years`;

  return {
    locale,
    title: ru ? resumeCopy.titleRu : `Résumé — ${person.name}`,
    description: ru
      ? resumeCopy.descriptionRu
      : `Software Engineer with ${duration} of professional experience across production frontend and full-stack development.`,

    chapter: t("label.chapter", resumeCopy.chapter),
    note: t("label.note", resumeCopy.note),
    download: t("label.download", resumeCopy.download),
    print: t("label.print", resumeCopy.print),
    pdfMissing: t("label.pdfMissing", resumeCopy.pdfMissing),
    languageLabel: t("label.language", resumeCopy.languageLabel),

    name: ru ? person.nameRu : person.name,
    roleLine: `${t("label.role", resumeCopy.role)} · ${duration} · ${t(
      "label.stack",
      resumeCopy.stack
    )}`,
    tz: t("label.tz", resumeCopy.tz),
    email: person.email,
    github: person.github,
    linkedin: person.linkedin,
    githubLabel: "github.com/Jimike110",
    linkedinLabel: "linkedin.com/in/jimike",

    sections: {
      skills: t("section.skills", resumeCopy.sections.skills),
      work: t("section.work", resumeCopy.sections.work),
      projects: t("section.projects", resumeCopy.sections.projects),
      education: t("section.education", resumeCopy.sections.education),
      recognitionLeadership: t(
        "section.recognitionLeadership",
        resumeCopy.sections.recognitionLeadership
      ),
      recommendations: t(
        "section.recommendations",
        resumeCopy.sections.recommendations
      ),
      languages: t("section.languages", resumeCopy.sections.languages),
      recognition: t("label.recognition", resumeCopy.sections.recognition),
      leadership: t("label.leadership", resumeCopy.sections.leadership),
    },

    skills: skills.map((group) => ({
      title: t(`skills.${group.id}.title`, group.title),
      items: t(`skills.${group.id}.items`, group.items),
    })),

    experience: experience.map((entry) => ({
      // English keeps the designed abbreviations; Russian is formatted from
      // structured dates ("янв — окт 2026", "ноя 2026 — н.в.").
      date: ru ? formatPeriodRu(entry) : entry.resumePeriod ?? entry.period,
      role: t(`exp.${entry.id}.role`, entry.role),
      org: t(`exp.${entry.id}.org`, entry.org, true),
      location: entry.location
        ? t(`exp.${entry.id}.location`, entry.location)
        : undefined,
      summary: t(`exp.${entry.id}.summary`, entry.summary),
      bullets: (entry.bullets ?? []).map((bullet, index) =>
        t(`exp.${entry.id}.b${index}`, bullet)
      ),
    })),

    projects: projects.filter(project => project.resumeDisplay).map((project) => {
      const link = project.links?.[0];
      return {
        title: t(`proj.${project.slug}.title`, project.title, true),
        href: link?.href,
        linkLabel: link
          ? t(`proj.${project.slug}.link`, link.label)
          : undefined,
        summary: t(`proj.${project.slug}.summary`, project.summary),
      };
    }),

    education: {
      // date: resumeCopy.education.date,
      degree: t("edu.degree", resumeCopy.education.degree),
      org: t("edu.org", resumeCopy.education.org),
    },

    recognition: achievements
      .slice(0, 4)
      .map((item, index) => t(`ach.${index}.title`, item.title))
      .join(" · "),
    leadership: leadership
      .map(
        (item, index) =>
          `${t(`lead.${index}.role`, item.role)}, ${t(
            `lead.${index}.org`,
            item.org
          )}`
      )
      .join(" · "),

    recommendations: recommendations.map((group) => ({
      name: t(`rec.${group.id}.name`, group.name, false),
      about: t(`rec.${group.id}.about`, group.about),
      link: group.link,
    })),

    languages: languageLevels.map((level) => ({
      name: t(`lang.${level.id}.name`, level.name),
      proficiency: t(`lang.${level.id}.proficiency`, level.proficiency),
    })),
  };
}

/** Build the résumé for a locale, falling back to English per string. */
export function buildResume(locale: Locale): ResumeModel {
  return makeResume(locale, (id, en) => {
    if (locale !== "ru") return en;
    const entry = cvRu[id];
    return entry && entry.en === en ? entry.ru : en;
  });
}

export interface ResumeString {
  id: string;
  en: string;
  keep: boolean;
}

/**
 * Every translatable string on the résumé, with its stable id. Used by the
 * translation and check scripts; the structure is the same `makeResume` the
 * page renders, so nothing can be missed.
 */
export function collectResumeStrings(): ResumeString[] {
  const seen = new Map<string, ResumeString>();
  makeResume("en", (id, en, keep) => {
    seen.set(id, { id, en, keep: Boolean(keep) });
    return en;
  });
  return [...seen.values()];
}
