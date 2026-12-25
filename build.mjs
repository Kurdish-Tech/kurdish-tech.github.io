// Builds dist/: one page per language from src/page.mjs + src/content/*.mjs, plus public/ as-is.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, LANGS } from "./src/site.mjs";
import { renderContributors, renderNotFound, renderPage } from "./src/page.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");
const hash = (s) => createHash("sha256").update(s).digest("hex").slice(0, 10);

await rm(dist, { recursive: true, force: true });
await cp(path.join(root, "public"), dist, { recursive: true });

const css = await readFile(path.join(root, "src/styles.css"), "utf8");
await mkdir(path.join(dist, "assets"), { recursive: true });
await writeFile(path.join(dist, "assets/styles.css"), css);
const js = await readFile(path.join(root, "src/main.js"), "utf8");
await writeFile(path.join(dist, "assets/main.js"), js);
const assets = { css: hash(css), js: hash(js), words: hash(await readFile(path.join(root, "public/assets/words.json"))) };

// Every page, per language: [path under the language root, renderer]. "" is the home page.
const PAGES = [
  ["", renderPage],
  [SITE.pages.contributors, renderContributors],
];

for (const lang of LANGS) {
  const { default: t } = await import(`./src/content/${lang.code}.mjs`);
  for (const [sub, render] of PAGES) {
    const dir = path.join(dist, lang.path, sub);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), render(t, lang, assets));
  }
  if (lang.code === "ku") await writeFile(path.join(dist, "404.html"), renderNotFound(t, lang, assets));
}

const alternates = (sub) =>
  LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${SITE.url}${l.path}${sub}"/>`).join("\n");
const locs = PAGES.flatMap(([sub]) =>
  LANGS.map((l) => `  <url>\n    <loc>${SITE.url}${l.path}${sub}</loc>\n${alternates(sub)}\n  </url>`),
);
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${locs.join("\n")}
</urlset>
`,
);

console.log(`built ${LANGS.length * PAGES.length} pages -> dist/`);
