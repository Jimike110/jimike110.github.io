#!/usr/bin/env node
/**
 * Build-time Russian translation for the résumé.
 *
 *   npm run cv:translate              translate what is missing, write cache + review
 *   npm run cv:translate -- --dry-run report only, no network, no writes, exit 0
 *   npm run cv:translate -- --refresh re-translate everything (ignore the cache)
 *
 * Design notes
 * - Strings are collected from the very same `makeResume` the page renders, so
 *   nothing can be missed and English edits are detected (cache entries are
 *   keyed by `id` and validated against `en`).
 * - Proper nouns marked `keep` never leave the machine.
 * - Glossary (`glossary.json`): `keep` terms are pinned verbatim, `map` phrases
 *   get a fixed Russian equivalent; exact whole-string matches skip DeepL.
 * - Dates, numbers and plurals are NOT translated here — they are formatted by
 *   `src/i18n/format.ts` at render time. A digit-preservation check still runs
 *   as a guardrail.
 * - Human corrections live in `cv.ru.overrides.json` and always win.
 *
 * Requires `DEEPL_API_KEY` (in the environment or `.env.local`, never
 * `VITE_`-prefixed). Without it the script exits 1 when translations are
 * missing — unless `--dry-run`.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  chunk,
  digits,
  loadDeepLKey,
  loadStrings,
  mdCell,
  paths,
  readJson,
  writeJson,
} from "./lib.mjs";

const argv = process.argv.slice(2);
const dryRun = argv.includes("--dry-run");
const refresh = argv.includes("--refresh");

async function deepl(key, apiPath, options = {}) {
  const host = key.endsWith(":fx")
    ? "https://api-free.deepl.com"
    : "https://api.deepl.com";
  const response = await fetch(`${host}${apiPath}`, {
    method: options.method ?? "POST",
    headers: {
      Authorization: `DeepL-Auth-Key ${key}`,
      "Content-Type": "application/json",
    },
    body: options.body,
  });
  if (!response.ok) {
    throw new Error(
      `DeepL ${apiPath} → ${response.status} ${await response.text()}`,
    );
  }
  return response.json();
}

/**
 * Create (or reuse) a DeepL glossary from `glossary.json`. `keep` terms map to
 * themselves so DeepL must leave them untouched; `map` terms get fixed targets.
 */
async function ensureGlossary(key, glossary) {
  const entries = [
    ...(glossary.keep ?? []).map((term) => ({
      source_term: term,
      target_term: term,
    })),
    ...Object.entries(glossary.map ?? {}).map(([source, target]) => ({
      source_term: source,
      target_term: target,
    })),
  ];
  if (!entries.length) return null;

  const name = "jimike-cv-ru";
  try {
    const list = await deepl(key, "/v2/glossaries", { method: "GET" });
    const existing = list.find(
      (g) => g.name === name && g.source_lang === "EN" && g.target_lang === "RU",
    );
    if (existing) return existing.glossary_id;
    const created = await deepl(key, "/v2/glossaries", {
      body: JSON.stringify({
        name,
        source_lang: "EN",
        target_lang: "RU",
        entries,
      }),
    });
    return created.glossary_id;
  } catch (error) {
    console.warn(`! glossary unavailable (${error.message}) — continuing without it`);
    return null;
  }
}

/* ---------- collect ---------- */

const strings = await loadStrings();
const glossary = await readJson(paths.glossary, { keep: [], map: {} });
const cache = await readJson(paths.cache, {});
const overrides = await readJson(paths.overrides, {});
const phraseMap = glossary.map ?? {};

/** One plan entry per source string, in source order. */
const plan = strings.map((s) => {
  const override = overrides[s.id];
  if (override && typeof override.ru === "string" && override.ru) {
    const stale = Boolean(override.en) && override.en !== s.en;
    return { s, kind: "manual", ru: override.ru, by: "manual", reviewed: true, stale };
  }
  if (s.keep) {
    return { s, kind: "kept", ru: s.en, by: "kept", reviewed: true };
  }
  const hit = cache[s.id];
  if (!refresh && hit && hit.en === s.en && hit.ru) {
    return {
      s,
      kind: "cached",
      ru: hit.ru,
      by: hit.by ?? "deepl",
      reviewed: hit.reviewed === true,
    };
  }
  if (phraseMap[s.en]) {
    return { s, kind: "mapped", ru: phraseMap[s.en], by: "map", reviewed: false };
  }
  return { s, kind: "missing", ru: null, reviewed: false };
});

const counts = plan.reduce((acc, p) => {
  acc[p.kind] = (acc[p.kind] ?? 0) + 1;
  return acc;
}, {});
const missing = plan.filter((p) => p.kind === "missing");

console.log(
  `résumé strings: ${strings.length} — kept ${counts.kept ?? 0}, cached ${
    counts.cached ?? 0
  }, mapped ${counts.mapped ?? 0}, overrides ${counts.manual ?? 0}, to translate ${
    missing.length
  }`,
);

if (dryRun) {
  for (const p of missing) console.log(`  ? ${p.s.id}: ${p.s.en}`);
  console.log("dry run — nothing written");
  process.exit(0);
}

/* ---------- translate ---------- */

let missingKey = false;
if (missing.length) {
  const key = await loadDeepLKey();
  if (!key) {
    missingKey = true;
    console.warn(
      [
        "",
        "No DEEPL_API_KEY found (set it in the environment or in .env.local).",
        `${missing.length} string(s) will stay in English for now:`,
        ...missing.map((p) => `  - ${p.s.id}: ${p.s.en}`),
        "",
        "Everything that needs no network (kept, mapped, cached, overrides) is still written.",
      ].join("\n"),
    );
  } else {
    const glossaryId = await ensureGlossary(key, glossary);

    for (const batch of chunk(missing, 25)) {
      const body = {
        text: batch.map((p) => p.s.en),
        source_lang: "EN",
        target_lang: "RU",
        preserve_formatting: true,
      };
      if (glossaryId) body.glossary_id = glossaryId;
      const out = await deepl(key, "/v2/translate", {
        body: JSON.stringify(body),
      });
      out.translations.forEach((translation, i) => {
        batch[i].ru = translation.text;
        batch[i].by = "deepl";
        batch[i].reviewed = false;
      });
      console.log(`  translated batch of ${batch.length}`);
    }
  }
}

/* ---------- checks ---------- */

const numberProblems = [];
const identical = [];
for (const p of plan) {
  if (!p.ru) continue;
  if (digits(p.s.en) !== digits(p.ru)) {
    numberProblems.push({ id: p.s.id, en: p.s.en, ru: p.ru });
  }
  if (
    p.ru === p.s.en &&
    !p.s.keep &&
    !phraseMap[p.s.en] &&
    /[a-zA-Z]{3,}/.test(p.s.en)
  ) {
    identical.push({ id: p.s.id, en: p.s.en });
  }
}

/* ---------- write ---------- */

const next = {};
for (const p of plan) {
  if (!p.ru) continue;
  next[p.s.id] = { en: p.s.en, ru: p.ru, reviewed: p.reviewed === true };
  if (p.by) next[p.s.id].by = p.by;
}
const sorted = Object.fromEntries(
  Object.entries(next).sort(([a], [b]) => a.localeCompare(b)),
);

const stale = plan.filter((p) => p.kind === "manual" && p.stale);
const unreviewed = Object.values(sorted).filter((v) => !v.reviewed);

await writeJson(paths.cache, sorted);

const report = [
  "# Russian résumé review",
  "",
  `Generated by \`npm run cv:translate\` on ${new Date().toISOString()}.`,
  "",
  `**${strings.length} strings** — kept ${counts.kept ?? 0}, cached ${
    counts.cached ?? 0
  }, mapped ${counts.mapped ?? 0}, overrides ${counts.manual ?? 0}, translated ${
    missing.length
  }.`,
  "",
  unreviewed.length
    ? `> **${unreviewed.length} line(s) still need human review** — approve with \`"reviewed": true\` in \`src/content/i18n/cv.ru.json\`, or correct them in \`src/content/i18n/cv.ru.overrides.json\` and re-run.`
    : "> All lines are marked reviewed.",
  "",
  "## Needs attention",
  "",
  ...(numberProblems.length
    ? [
        "### Number mismatches",
        "",
        ...numberProblems.map((p) => `- \`${p.id}\`: \`${p.en}\` → \`${p.ru}\``),
        "",
      ]
    : []),
  ...(stale.length
    ? [
        "### Stale overrides (English changed since the override was written)",
        "",
        ...stale.map((p) => `- \`${p.s.id}\``),
        "",
      ]
    : []),
  ...(identical.length
    ? [
        "### Untranslated (Russian is identical to English)",
        "",
        ...identical.map((p) => `- \`${p.id}\`: ${p.en}`),
        "",
      ]
    : []),
  ...(!numberProblems.length && !stale.length && !identical.length
    ? ["Nothing flagged. Good to go.", ""]
    : []),
  "## All strings",
  "",
  "| id | status | EN | RU |",
  "| --- | --- | --- | --- |",
  ...plan.map(
    (p) =>
      `| ${mdCell(p.s.id)} | ${mdCell(p.stale ? "stale override" : p.kind)} | ${mdCell(
        p.s.en,
      )} | ${mdCell(p.ru ?? "—")} |`,
  ),
  "",
];

await mkdir(path.dirname(paths.review), { recursive: true });
await writeFile(paths.review, report.join("\n"), "utf8");

console.log(`cache  → ${path.relative(process.cwd(), paths.cache)}`);
console.log(`review → ${path.relative(process.cwd(), paths.review)}`);

if (numberProblems.length) {
  console.error(
    `\n${numberProblems.length} number mismatch(es) — fix them in cv.ru.overrides.json:\n` +
      numberProblems.map((p) => `  ${p.id}: ${p.en} → ${p.ru}`).join("\n"),
  );
  process.exit(1);
}

if (missingKey) {
  console.error(
    `\n${missing.length} string(s) still untranslated — add DEEPL_API_KEY to .env.local and re-run.`,
  );
  process.exit(1);
}

console.log("done");
