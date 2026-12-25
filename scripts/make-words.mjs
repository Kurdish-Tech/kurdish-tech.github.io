// The small word list behind the search on the home page -> public/assets/words.json
//   node scripts/make-words.mjs <path to Ferheng's public/data>
// Kurmancî: every entry that has an Arabic meaning. Soranî and Zazakî: every entry with a short
// Kurmancî equivalent, or an Arabic one. Meanings are copied as Ferheng gives them, never derived.
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const data = process.argv[2];
if (!data) throw new Error("usage: node scripts/make-words.mjs <Ferheng public/data>");
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public/assets/words.json");
const bare = (s) => s.normalize("NFC").replace(/[\u064B-\u0652\u0670]/g, "").replace(/\s+/g, " ").trim();

const words = { ku: new Map(), sor: new Map(), zza: new Map() };
const reverse = JSON.parse(await readFile(path.join(data, "ar-reverse-index.json"), "utf8"));
for (const ar in reverse)
  for (const { d, w } of reverse[ar]) {
    const list = words[d].get(w) ?? words[d].set(w, []).get(w);
    if (list.length < 3 && !list.includes(bare(ar))) list.push(bare(ar));
  }
for (const d of ["sor", "zza"])
  for (const file of await readdir(path.join(data, d))) {
    if (file === "index.json") continue;
    for (const e of JSON.parse(await readFile(path.join(data, d, file), "utf8"))) {
      if (words[d].has(e.word)) continue;
      const first = (e.kurmanci_equivalents?.length ? e.kurmanci_equivalents : (e.glosses?.[0] || "").split(/[,;\n]/)).map(bare).filter((x) => x && x.length < 28 && !/[()\d:]/.test(x));
      if (first.length) words[d].set(e.word, first.slice(0, 2));
    }
  }
// { dialect: [[word, meaning, meaning], ...] }
const json = JSON.stringify(Object.fromEntries(Object.entries(words).map(([d, m]) => [d, [...m].map(([w, l]) => [w, ...l])])));
await writeFile(out, json);
console.log(Object.entries(words).map(([d, m]) => `${d} ${m.size}`).join(", "), "·", Math.round(gzipSync(json).length / 1024), "KB gzipped");
