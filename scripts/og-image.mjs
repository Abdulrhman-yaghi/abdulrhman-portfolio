// Generates public/og-image.png and public/og-image-ar.png (1200x630) in the style of the site's sign.
// Run with `npm run og-image` after changing the name, role or headline.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const font = (pkg, file) =>
  `data:font/woff2;base64,${fs.readFileSync(path.join(root, "node_modules/@fontsource", pkg, "files", file)).toString("base64")}`;

const page = ({ lang, dir, title, who }) => `<!doctype html><html><head><style>
@font-face { font-family: RakkasArabic; src: url(${font("rakkas", "rakkas-arabic-400-normal.woff2")}); }
@font-face { font-family: Rakkas; src: url(${font("rakkas", "rakkas-latin-400-normal.woff2")}); }
@font-face { font-family: Familjen; font-weight: 700; src: url(${font("familjen-grotesk", "familjen-grotesk-latin-700-normal.woff2")}); }
@font-face { font-family: Readex; font-weight: 700; src: url(${font("readex-pro", "readex-pro-arabic-700-normal.woff2")}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; padding: 44px 64px; overflow: hidden; background: #c8311b; color: #fff; }
.name { font: 214px/1.25 RakkasArabic; white-space: nowrap;
  text-shadow: -2px 2px #1c2468, -4px 4px #1c2468, -6px 6px #1c2468, -8px 8px #1c2468; }
h1 { margin-top: 20px; font: 400 84px/.98 Rakkas, RakkasArabic; font-kerning: none; }
h1:lang(ar) { line-height: 1.15; font-kerning: auto; }
.who { margin-top: 26px; font: 700 28px Familjen, Readex; }
</style></head><body dir="${dir}">
<p class="name" lang="ar" dir="rtl">عبدالرحمن ياغي</p>
<h1 lang="${lang}">${title}</h1>
<p class="who">${who}</p>
</body></html>`;

const images = [
  {
    file: "og-image.png",
    lang: "en",
    dir: "ltr",
    title: "I build and fix<br>web applications.",
    who: "Abdulrhman Yaghi, backend developer in Amman, Jordan",
  },
  {
    file: "og-image-ar.png",
    lang: "ar",
    dir: "rtl",
    title: "أبني تطبيقات الويب<br>وأصلحها.",
    who: "مطوّر واجهات خلفية في عمّان، الأردن",
  },
];

// CHROME_PATH is optional: point it at a local Chromium if Playwright's own browser isn't installed.
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
});
const tab = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
for (const image of images) {
  await tab.setContent(page(image));
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: path.join(root, "public", image.file) });
  console.log(`wrote public/${image.file}`);
}
await browser.close();
