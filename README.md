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
- `/work` and `/work/:slug` — project index and six case studies
- `/about`, `/experience`, `/services`, `/notes`, `/resume`, `/contact`
- `/archive` — earlier projects

Notes intentionally show an empty state until real writing is ready. No sample articles, testimonials, client claims or unverified performance metrics are fabricated. Recognition that still needs documentary confirmation is labelled in the experience page.

## Themes and accessibility

Both visual presets are available in the theme switcher: Folia (ivory, burgundy and gold) and Forest (ivory, green and gold). The selected theme is saved in local storage. The site includes keyboard-accessible navigation, semantic landmarks, focus states, reduced-motion handling, a mobile reading layout and a print stylesheet for the résumé.

## Contact form

Without configuration, the validated form opens a pre-filled email to `oladoyemike@gmail.com`; it does not store submissions. To connect a real service, set `VITE_CONTACT_ENDPOINT` to an endpoint that accepts a JSON `POST` with `{ "name", "email", "message" }` and returns a successful HTTP status. Configure it in the deployment environment and rebuild. The endpoint must handle its own validation, spam protection and privacy obligations.

## Deployment

The project is configured for Vercel static deployment. `vercel.json` rewrites client-side routes to the Vite entry point. Build command: `npm run build`; output directory: `dist`.

## Content accuracy and confidentiality

Project copy is based on the source projects and the supplied portfolio handoff. ITMO.Connect uses five-second polling, not WebSockets. Shawarma is described as a demonstration deployment, and Bankify as a working product. Avito's case study intentionally excludes internal code, URLs, screenshots, architecture details and sensitive metrics.

See [ASSETS.md](./ASSETS.md) for image provenance and a checklist of assets that can be added later.
