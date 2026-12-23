# Asset checklist

The portfolio uses screenshots from Michael's project repositories and public demos. Local display copies live in `public/assets/`.

## In use

Shawarma and LLM Compare use local WebP previews at 300, 432, 640 and 912 pixels wide for the book, index and work cards. They are downsampled from the original screenshots with browser canvas high-quality smoothing. The source rectangles (left, top, width, height) are (78, 222, 946, 1182) for the menu and (178, 0, 2120, 2650) for the comparison. The case studies retain their original images.

- **ITMO.Connect** — `public/assets/projects/itmo-connect/` (`requests.png`, `chats.png`, `directory.png`, `thread.png`). Actual prototype screens. The case page uses a three-screen cover and a phone-oriented gallery.
- **Shawarma Ordering** — `public/assets/projects/shawarma/` (`menu.jpg`, `checkout.png`, `kitchen.png`, `analytics.png`). Project screenshots and product imagery.
- **Smart Parking** — currently uses an original typographic/illustrative project plate. `public/assets/projects/smart-parking/qr.png` is a QR-code artifact, not a representative interface screenshot.
- **LLM Compare** — `llm-compare/comparison.png` comes from the [repository README](https://github.com/Jimike110/llm_compare). `composer.jpg` shows the [public demo](https://llm-compare-oe9l.onrender.com/) before submission.
- **Bankify** — `bankify/sign-in.jpg`, `sign-up.jpg` and `mobile.jpg` show [public authentication screens](https://bankify-jimike.vercel.app/sign-in). The inset dashboard is part of the site's illustration.
- **Kamchatka** — `kamchatka/home.jpg` and `mobile.jpg` show the [public homepage](https://kamchatka-adventures.vercel.app/) at desktop and phone widths.
- **Avito** — uses an original confidential typographic plate only. No internal images, URLs or implementation details are included.
- **Archive** — `public/assets/archive/` contains the existing NEVARIA and MARKETPLACE imagery plus screenshots of [Historical Dates](https://historical-dates-jimike.vercel.app/) and [GymLike](https://gymlike.netlify.app/).
- **Brand** — `public/favicon.svg` and `public/og.svg` are original vector artwork for this portfolio.

## Before publishing

- [ ] Confirm permission and attribution requirements for every project screenshot and archive image.
- [ ] Replace Smart Parking's plate only if a real, non-sensitive interface screenshot becomes available; do not present its QR artifact as a product UI.
- [ ] Keep Avito confidential: do not add internal screenshots, URLs, source code, architecture specifics or sensitive metrics.
- [ ] Optimize any new raster assets for the web and provide useful alt text. Keep original screenshots outside the site repository where practical.
- [ ] Review the Open Graph preview after deployment on the target social platforms.
