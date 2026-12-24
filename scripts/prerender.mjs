// Runs after `vite build` and the SSR build of src/entry-server.tsx.
// 1. Injects the server-rendered app into dist/index.html (English) and dist/ar/index.html (Arabic).
// 2. Adds Person JSON-LD built from src/config.ts (only links that are public on the site).
// 3. Writes dist/sitemap.xml and dist/robots.txt using siteUrl from src/config.ts.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, profile } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);
const site = profile.siteUrl?.replace(/\/$/, "");
if (!site) throw new Error("profile.siteUrl is not set (see src/config.ts)");

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdulrhman Yaghi",
  alternateName: "عبدالرحمن ياغي",
  jobTitle: "Backend Developer",
  url: `${site}/`,
  image: `${site}/og-image.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Amman",
    addressCountry: "Jordan",
  },
  knowsAbout: [
    "PHP",
    "Laravel",
    "Python",
    "Django",
    "JavaScript",
    "REST APIs",
    "SQL",
    "PostgreSQL",
  ],
  // No email here on purpose: the owner prefers it not to be repeated across the site.
  sameAs: [
    profile.linkedin,
    profile.github,
    profile.upwork,
    profile.mostaqel,
  ].filter(Boolean),
};
// Escape "<" so the JSON can never close the script tag early.
const jsonLd = `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, "\\u003c")}</script>`;

// Preload the fonts used above the fold, so the hero doesn't re-wrap
// (and shift) when they arrive. Their file names are hashed by Vite.
const assets = fs.readdirSync(path.join(dist, "assets"));
const sharedFonts = [
  /^rakkas-arabic-400-normal-.*\.woff2$/,
  /^rakkas-latin-400-normal-.*\.woff2$/,
  /^familjen-grotesk-latin-400-normal-.*\.woff2$/,
];
const pages = [
  { lang: "en", url: "/", file: "index.html", fonts: sharedFonts },
  {
    lang: "ar",
    url: "/ar/",
    file: "ar/index.html",
    fonts: [...sharedFonts, /^readex-pro-arabic-400-normal-.*\.woff2$/],
  },
];
for (const { lang, file, fonts } of pages) {
  const pagePath = path.join(dist, file);
  const html = fs.readFileSync(pagePath, "utf8");
  if (!html.includes("<!--app-->") || !html.includes("<!--json-ld-->"))
    throw new Error(
      `dist/${file} is missing the <!--app--> or <!--json-ld--> placeholder`,
    );
  const preloads = fonts
    .map((pattern) => assets.find((asset) => pattern.test(asset)))
    .filter(Boolean)
    .map(
      (asset) =>
        `<link rel="preload" href="/assets/${asset}" as="font" type="font/woff2" crossorigin />`,
    )
    .join("\n    ");
  fs.writeFileSync(
    pagePath,
    html
      .replace("<!--app-->", () => render(lang))
      .replace("<!--json-ld-->", () => `${preloads}\n    ${jsonLd}`),
  );
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
  .map(
    ({ url }) => `  <url>
    <loc>${site}${url}</loc>
${pages.map((p) => `    <xhtml:link rel="alternate" hreflang="${p.lang}" href="${site}${p.url}"/>`).join("\n")}
    <lastmod>${today}</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>
`,
);
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(
  `prerendered both languages, wrote sitemap.xml and robots.txt for ${site}`,
);
