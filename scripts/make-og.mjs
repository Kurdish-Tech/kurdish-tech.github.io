// Link-preview images (1200×630) for each language -> public/og/og-<lang>.png
// The home page's night sky at that size: same stylesheet, heading and logo.
// Uses a local Chrome; set CHROME to its path if it is not in the default place.
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { LANGS } from "../src/site.mjs";
import { mark } from "../src/page.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const tmp = await mkdtemp(path.join(os.tmpdir(), "kt-og-"));
const css = await readFile(path.join(root, "src/styles.css"), "utf8");

for (const lang of LANGS) {
  const { default: t } = await import(`../src/content/${lang.code}.mjs`);
  const html = `<!doctype html><html lang="${lang.code}" dir="${lang.dir}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Beiruti:wght@700&family=Vazirmatn:wght@500&display=block" rel="stylesheet">
<style>${css}
  html,body{width:1200px;height:630px;overflow:hidden}
  .og{position:relative;width:1200px;height:630px;background:radial-gradient(circle at ${lang.dir === "rtl" ? 27 : 73}% 50%,#2a3040,#181c26 45%,#0f1219);color:#fff}
  .og .sun{position:absolute;top:-25px;inset-inline-end:-20px;width:680px;height:680px}
  .og .brand{position:absolute;top:44px;inset-inline-start:60px;font-size:34px;gap:14px}.og .brand .mark{width:62px;height:62px}
  .og h1{position:absolute;inset-block:0;margin-block:auto;height:fit-content;inset-inline-start:60px;width:530px;font-size:84px;line-height:.96}
  [dir=rtl] .og h1{line-height:1.1}
</style></head><body>
<div class="og">${mark("sun")}<div class="brand">${mark()}<span>Kurdish Tech</span></div><h1>${t.hero.title}</h1></div>
</body></html>`;
  const file = path.join(tmp, `og-${lang.code}.html`);
  await writeFile(file, html);
  const out = path.join(root, "public", "og", lang.og);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", `--user-data-dir=${path.join(tmp, "profile-" + lang.code)}`, "--hide-scrollbars", "--virtual-time-budget=5000", "--window-size=1200,630", `--screenshot=${out}`, pathToFileURL(file).href], { stdio: "ignore", timeout: 30000 });
  console.log("wrote", path.relative(root, out), "·", t.hero.title);
}
