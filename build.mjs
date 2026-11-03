// Builds dist/: one page per language from src/page.mjs + src/content/*.mjs, plus public/ as-is.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, LANGS } from "./src/site.mjs";
import { renderNotFound, renderPage } from "./src/page.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");
const hash = (s) => createHash("sha256").update(s).digest("hex").slice(0, 10);

await rm(dist, { recursive: true, force: true });
await cp(path.join(root, "public"), dist, { recursive: true });

const css = await readFile(path.join(root, "src/styles.css"), "utf8");
const js = await readFile(path.join(root, "src/main.js"), "utf8");
await mkdir(path.join(dist, "assets"), { recursive: true });
await writeFile(path.join(dist, "assets/styles.css"), css);
await writeFile(path.join(dist, "assets/main.js"), js);
const assets = { css: hash(css), js: hash(js) };

for (const lang of LANGS) {
  const { default: t } = await import(`./src/content/${lang.code}.mjs`);
  const dir = path.join(dist, lang.path);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), renderPage(t, lang, assets));
  if (lang.code === "ku") await writeFile(path.join(dist, "404.html"), renderNotFound(t, lang, assets));
}

const alternates = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${SITE.url}${l.path}"/>`).join("\n");
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map((l) => `  <url>\n    <loc>${SITE.url}${l.path}</loc>\n${alternates}\n  </url>`).join("\n")}
</urlset>
`,
);

console.log(`built ${LANGS.length} pages -> dist/`);
