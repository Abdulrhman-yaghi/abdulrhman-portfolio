# Abdulrhman Yaghi portfolio

A React, TypeScript, and Vite portfolio for a backend developer who builds web applications and fixes bugs in existing ones.

Live website: https://abdulrhman-portfolio.pages.dev/

## Local development

```sh
npm ci
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Cloudflare Pages deploys the main branch with framework preset None, build command npm run build, and output directory dist. Vite 8 needs Node 20.19 or newer in the Pages build settings.

The build also:

- prerenders the page into `dist/index.html` and `dist/ar/index.html` (`src/entry-server.tsx` and `scripts/prerender.mjs`), so crawlers and link previews see the content without JavaScript; the browser then hydrates it
- preloads the above-the-fold fonts, adds Person JSON-LD built from src/config.ts (no email), and writes `sitemap.xml` and `robots.txt`
- emits a static, `noindex` `404.html`, which Cloudflare Pages serves with HTTP 404 for unknown paths

The production address for canonical, Open Graph, JSON-LD and sitemap URLs is `siteUrl` in src/config.ts. `public/og-image.png` and `public/og-image-ar.png` (1200×630) are regenerated with `npm run og-image`.

## Design

The site is styled after a repair shop: the hero is a painted bilingual signboard, and the contact form is the pink copy of a job ticket.

- **Colours:** sign red, ticket pink, ink blue and white. They are defined at the top of `src/index.css`. Red text on pink is only 3.9:1, so small text on pink is always ink blue.
- **Type:** Rakkas for the Arabic name and the headings, Familjen Grotesk for everything else.
- **Structure:** each section is a component with its own stylesheet in `src/sections`.
- **The shelf:** `src/sections/Shelf.tsx` is a small model of two Stockroom rules: orders can't oversell, and a cancellation returns stock once. It runs in the browser and is not connected to Stockroom.

Stockroom is currently the only published case study. `docs/redesign` records the previous design and its measurements.

## Languages

English is the default at `/`. Arabic is at `/ar/`, laid out right to left. Both are prerendered and link to each other with `hreflang`.

- All text is in `src/content.en.tsx` and `src/content.ar.tsx`. TypeScript reports an error if either is missing a string.
- Page titles, descriptions and social tags are in `index.html` and `ar/index.html`.
- Arabic body text uses Readex Pro. Headings use Rakkas in both languages.
- The 404 page is in English with a link to the Arabic home page.

## Contact behavior

Edit src/config.ts for public contact and project links. Missing profile links are hidden. Email and LinkedIn are configured.

The email address is not printed on the page. Visitors use the ticket's email button or copy the address with a button; the address is only shown if copying fails. The contact selector offers a project inquiry (the default), a bug report, or a general message. Only a bug report adds a subject and body to Gmail or the default email app. Visitors can edit the report before opening their draft. Project inquiries, including volunteer opportunities, open blank drafts.

No message is submitted from this website. The report stays in React memory for the current page visit and is not saved to a server or browser storage.

## Verification

```sh
npx playwright install chromium
npm test
```

The browser suite covers widths of 320, 390, 768, and 1440 pixels, the active navigation state, the shelf's stock rules, both languages, keyboard controls, contrast scans in each contact mode, reduced motion, clipboard fallback, edited bug drafts, blank general drafts, user text spacing, SEO metadata and heading order, and that the email address is not printed on the page. Screenshots are generated in qa and excluded from Git. Automated checks do not replace a screen reader review.

## Optional content

Supply Upwork and Mostaqel profile links when ready. Add only project outcomes and testimonials that can be supported by evidence. The Stockroom screenshot contains fictional demo data.
