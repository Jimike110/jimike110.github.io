# Michael Oladoye — Portfolio

A narrative portfolio for Michael Oladoye, designed as a digital book. It presents 3+ years of professional software-development experience across frontend engineering, full-stack product delivery and production systems, alongside selected mobile and product work.

**Live site:** [jimike.vercel.app](https://jimike.vercel.app)

## Stack

- React 19, TypeScript and Vite
- React Router for page routing
- GSAP and Lenis for restrained motion and smooth scrolling
- Hand-authored CSS, semantic HTML and locally hosted fonts

## Run locally

Requires Node.js 22 or newer.

```sh
npm install
npm run dev
```

Create a production build with:

```sh
npm run build
npm run preview
```

`npm run lint` runs Oxlint.

## Pages

- `/` — scroll-driven book and portfolio introduction
- `/work` and `/work/:slug` — all case studies, including the professional Avito write-up
- `/about`, `/experience`, `/services`, `/notes`, `/resume`, `/contact`
- `/ru/resume` — the résumé in Russian (same content, other language)
- `/archive` — earlier projects

Notes intentionally show an empty state until real writing is ready. No sample articles, testimonials, client claims or unverified performance metrics are fabricated. Recognition that still needs documentary confirmation is labelled in the experience page.

## Themes and accessibility

Edit `src/content/projects.ts` to change the selection. Array order determines the ranking and next-project links. Set `featured: true` to include an entry in the homepage book and index. The separate `resumeDisplay` flag controls résumé inclusion. Use `portraitCover` and `portraitAlt` for a dedicated vertical screenshot. Additional studies live in `src/content/archive.ts`.

Both visual presets are available in the theme switcher: Folia (ivory, burgundy and gold) and Forest (ivory, green and gold). The selected theme is saved in local storage. The site includes keyboard-accessible navigation, semantic landmarks, focus states, reduced-motion handling, a mobile reading layout and a print stylesheet for the résumé.

## Contact form

Without configuration, the validated form opens a pre-filled email to `ol******ke@gmail.com`; it does not store submissions. To connect a real service, set `VITE_CONTACT_ENDPOINT` to an endpoint that accepts a JSON `POST` with `{ "name", "email", "message" }` and returns a successful HTTP status. Configure it in the deployment environment and rebuild. The endpoint must handle its own validation, spam protection and privacy obligations.

## Résumé in two languages

The résumé exists at `/resume` (English) and `/ru/resume` (Russian). The URL is the source of truth — the EN/RU switch on the page is just navigation — and the last language used is remembered so the "Résumé" links in the header and footer open it again. Only the résumé sheet is localised; the rest of the site stays in English.

Russian text is produced at **build time**, never in the browser:

- `src/i18n/resume.ts` builds the page from one view-model and records every translatable string with a stable id. The translator and the page use the same structure, so nothing can drift or be missed.
- `src/i18n/format.ts` formats dates and plurals with `Intl` (`янв — окт 2026`, `3+ года`) — numbers are rules, not copy.
- `scripts/cv/translate.mjs` translates what is missing through the **DeepL API** (key in `.env.local` as `DEEPL_API_KEY`, never `VITE_`-prefixed, never committed), guarded by `src/content/i18n/glossary.json`: proper nouns and technology names are pinned, common phrases have fixed Russian equivalents, and a digit-preservation check fails the run on number drift.
- Results land in `src/content/i18n/cv.ru.json`, keyed by id plus the English source, so re-running after a copy edit translates only what changed. Corrections belong in `src/content/i18n/cv.ru.overrides.json` and always win.

```sh
npm run cv:translate              # translate missing strings, write the cache
npm run cv:translate -- --dry-run # list what would be sent, no network
npm run cv:translate -- --refresh # re-translate everything
npm run cv:pdf                    # render both PDFs into public/cv/
npm run cv:check                  # CI gate: PDFs exist and match the content
```

`cv/ru-review.md` is generated on every run: an EN ‖ RU table of all strings with anything needing a human eye flagged at the top.

### PDFs

`npm run cv:pdf` builds the site, prints `/resume` and `/ru/resume` to A4 with a real browser, and commits the results as `public/cv/Oladoye-Michael-CV-{EN,RU}.pdf` together with `src/content/i18n/pdfManifest.ts`. The manifest carries a content hash per file, and `npm run cv:check` fails when the English content changes without the PDFs being regenerated — so the deploy stays fully static (no browser or API key on Vercel), while the download button can never serve a stale document. The button always downloads the PDF in the language currently being read.

## Deployment

The project is configured for Vercel static deployment. `vercel.json` rewrites client-side routes to the Vite entry point. Build command: `npm run build`; output directory: `dist`.

## Content accuracy and confidentiality

Project copy is based on the source projects and the supplied portfolio handoff. ITMO.Connect uses five-second polling, not WebSockets. Shawarma is described as a demonstration deployment, and Bankify as a working product. Avito's case study intentionally excludes internal code, URLs, screenshots, architecture details and sensitive metrics.

See [ASSETS.md](./ASSETS.md) for image provenance and a checklist of assets that can be added later.
