// Link-preview images (1200×630) for each language -> public/og/og-<lang>.png
// Uses a local Chrome; set CHROME to its path if it is not in the default place.
import { execFileSync } from "node:child_process";
import { mkdtemp, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { LANGS } from "../src/site.mjs";
import { mark } from "../src/page.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const tmp = await mkdtemp(path.join(os.tmpdir(), "kt-og-"));
const strip = (s) => s.replace(/<\/?em>/g, "");

for (const lang of LANGS) {
  const { default: t } = await import(`../src/content/${lang.code}.mjs`);
  const title = t.hero.title.replace(/<em>(.*?)<\/em>/, '<span class="gold">$1</span>');
  const ar = lang.code === "ar";
  const html = `<!doctype html><html lang="${lang.code}" dir="${lang.dir}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..500&family=Manrope:wght@600..800&family=Vazirmatn:wght@500..800&display=block" rel="stylesheet">
<style>
  html,body{margin:0;width:1200px;height:630px;overflow:hidden}
  body{background:radial-gradient(700px 520px at ${ar ? "18%" : "82%"} 50%,rgba(242,179,61,.22),transparent 62%),#0b0d12;color:#eef1f5;
       display:flex;align-items:center;gap:56px;padding:0 84px;box-sizing:border-box;font-family:${ar ? "Vazirmatn" : "Manrope"},sans-serif}
  .copy{flex:1}
  .brand{display:flex;align-items:center;gap:14px;font:800 28px Manrope;direction:ltr;${ar ? "justify-content:flex-end;" : ""}}
  .brand svg{width:54px;height:54px}
  h1{margin:34px 0 26px;font:${ar ? "800 64px/1.25 Vazirmatn" : "340 72px/1.02 Fraunces"};letter-spacing:${ar ? "0" : "-.03em"}}
  .gold{color:#f2b33d;${ar ? "" : "font-style:italic;"}}
  .url{color:#8e97aa;font:600 24px Manrope;direction:ltr;${ar ? "text-align:right;" : ""}}
  .art{width:400px;height:400px;flex:none}
  .mark .arc{fill:none;stroke:#d7372f;stroke-width:16;stroke-linecap:round}.mark .rays,.mark .disc{fill:#f2b33d}
  .art .disc{filter:drop-shadow(0 0 24px rgba(242,179,61,.6))}
</style></head><body>
<div class="copy"><div class="brand">${mark()}Kurdish Tech</div><h1>${title}</h1><div class="url">kurdishtech.org</div></div>
<div class="art">${mark()}</div>
</body></html>`;
  const file = path.join(tmp, `og-${lang.code}.html`);
  await writeFile(file, html);
  const out = path.join(root, "public", "og", lang.og);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--virtual-time-budget=5000", "--window-size=1200,630", `--screenshot=${out}`, pathToFileURL(file).href], { stdio: "ignore" });
  console.log("wrote", path.relative(root, out), "·", strip(t.hero.title));
}
