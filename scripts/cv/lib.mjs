/**
 * Shared helpers for the résumé translation/PDF pipeline.
 *
 * Everything here is deliberately dependency-light: Node built-ins plus a
 * short-lived Vite server used only to load the TypeScript content modules
 * from plain Node scripts.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
);

export const paths = {
  cache: path.join(ROOT, "src", "content", "i18n", "cv.ru.json"),
  overrides: path.join(ROOT, "src", "content", "i18n", "cv.ru.overrides.json"),
  glossary: path.join(ROOT, "src", "content", "i18n", "glossary.json"),
  manifest: path.join(ROOT, "src", "content", "i18n", "pdfManifest.ts"),
  review: path.join(ROOT, "cv", "ru-review.md"),
  cvOut: path.join(ROOT, "public", "cv"),
};

export const LOCALES = ["en", "ru"];

export async function readJson(file, fallback) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error && error.code === "ENOENT") return fallback;
    throw error;
  }
}

export async function writeJson(file, value) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

/** A Vite server in middleware mode, used only to `ssrLoadModule` TS sources. */
export async function createProjectServer() {
  const { createServer } = await import("vite");
  return createServer({
    root: ROOT,
    logLevel: "silent",
    server: { middlewareMode: true },
    appType: "spa",
  });
}

/** Load the collector that walks the real résumé structure. */
export async function loadStrings() {
  const server = await createProjectServer();
  try {
    const mod = await server.ssrLoadModule("/src/i18n/resume.ts");
    return mod.collectResumeStrings();
  } finally {
    await server.close();
  }
}

/**
 * The strings a locale actually renders — mirrors `buildResume` exactly:
 * English is the source, Russian falls back to English per string whenever the
 * cache has no entry or its English no longer matches.
 */
export function resolvedPairs(strings, cache, locale) {
  return strings.map((s) => {
    if (locale === "ru") {
      const entry = cache[s.id];
      return [s.id, entry && entry.en === s.en ? entry.ru : s.en];
    }
    return [s.id, s.en];
  });
}

/** Short content hash binding a rendered artifact to the text it came from. */
export function contentHash(strings, cache, locale) {
  const json = JSON.stringify(resolvedPairs(strings, cache, locale));
  return createHash("sha256").update(json).digest("hex").slice(0, 16);
}

/** Digits only, so `1,500` / `1 500` / `1500` all compare equal. */
export function digits(value) {
  return String(value).replace(/\D+/g, "");
}

/** Split a list into batches of `size`. */
export function chunk(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

/**
 * Read `DEEPL_API_KEY` from the environment or from `.env.local` / `.env`.
 * The key must never be `VITE_`-prefixed — it must not reach the browser.
 */
export async function loadDeepLKey() {
  if (process.env.DEEPL_API_KEY) return process.env.DEEPL_API_KEY.trim();
  for (const name of [".env.local", ".env"]) {
    try {
      const text = await readFile(path.join(ROOT, name), "utf8");
      for (const line of text.split(/\r?\n/)) {
        const match = line.match(/^\s*DEEPL_API_KEY\s*=\s*(.*)$/);
        if (match) {
          return match[1].trim().replace(/^["']|["']$/g, "");
        }
      }
    } catch (error) {
      if (!error || error.code !== "ENOENT") throw error;
    }
  }
  return null;
}

/** Markdown-escape a cell of the review table. */
export function mdCell(value) {
  return String(value)
    .replace(/\|/g, "\\|")
    .replace(/\r?\n/g, "<br>")
    .trim();
}
