#!/usr/bin/env node
/**
 * CI gate for the résumé artifacts.
 *
 *   npm run cv:check            fail on missing/stale PDFs (warnings otherwise)
 *   npm run cv:check -- --strict also fail on untranslated or unreviewed lines
 *
 * Verifies, per locale, that:
 * - `pdfManifest.ts` has an entry,
 * - the committed PDF exists in `public/cv/` and really is a PDF,
 * - its content hash still matches the current résumé content.
 *
 * Runs in plain Node — no browser, no network, no API key — so it is safe to
 * run on every push.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  contentHash,
  createProjectServer,
  paths,
  readJson,
} from "./lib.mjs";

const strict = process.argv.includes("--strict");
const problems = [];
const notes = [];

const strings = await readStrings();
const cache = await readJson(paths.cache, {});

const server = await createProjectServer();
let manifest;
try {
  ({ pdfManifest: manifest } = await server.ssrLoadModule(
    "/src/content/i18n/pdfManifest.ts",
  ));
} catch (error) {
  console.error(`could not load pdfManifest.ts: ${error.message}`);
  process.exit(1);
} finally {
  await server.close();
}

for (const locale of ["en", "ru"]) {
  const info = manifest[locale];
  if (!info) {
    problems.push(`${locale}: no manifest entry — run \`npm run cv:pdf\``);
    continue;
  }

  const file = path.join(paths.cvOut, info.file);
  const buffer = await readFile(file).catch(() => null);
  if (!buffer) {
    problems.push(
      `${locale}: missing public/cv/${info.file} — run \`npm run cv:pdf\``,
    );
    continue;
  }
  if (buffer.subarray(0, 5).toString("latin1") !== "%PDF-") {
    problems.push(`${locale}: public/cv/${info.file} is not a PDF`);
  }

  const hash = contentHash(strings, cache, locale);
  if (hash !== info.contentHash) {
    problems.push(
      `${locale}: stale PDF (manifest ${info.contentHash}, content ${hash}) — ` +
        `English changed; run \`npm run cv:translate\` then \`npm run cv:pdf\``,
    );
  } else {
    console.log(`${locale}: ${info.file} ok (hash ${hash})`);
  }
}

const untranslated = strings.filter(
  (s) => !s.keep && (!cache[s.id] || cache[s.id].en !== s.en),
);
if (untranslated.length) {
  const preview = untranslated
    .slice(0, 8)
    .map((s) => s.id)
    .join(", ");
  notes.push(
    `${untranslated.length} untranslated string(s) — Russian falls back to English: ${preview}${
      untranslated.length > 8 ? ", …" : ""
    }`,
  );
}

const unreviewed = Object.entries(cache).filter(([, v]) => !v.reviewed);
if (unreviewed.length) {
  notes.push(
    `${unreviewed.length} translated line(s) not yet marked reviewed (see cv/ru-review.md)`,
  );
}

for (const note of notes) console.warn(`warn: ${note}`);

if (problems.length) {
  console.error(`\ncv:check failed:`);
  for (const problem of problems) console.error(`  ✗ ${problem}`);
  process.exit(1);
}

if (strict && notes.length) {
  console.error(`\ncv:check failed (strict):`);
  for (const note of notes) console.error(`  ✗ ${note}`);
  process.exit(1);
}

console.log("cv:check passed");

async function readStrings() {
  const server = await createProjectServer();
  try {
    const mod = await server.ssrLoadModule("/src/i18n/resume.ts");
    return mod.collectResumeStrings();
  } finally {
    await server.close();
  }
}
