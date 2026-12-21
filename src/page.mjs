import { SITE, LANGS } from "./site.mjs";

const L = SITE.links;
const fmt = (n) => n.toLocaleString("en-US");

// ── The logo (direction C), same geometry as scripts/make-logo.py ──────────────────────────
const N = 21;
const STEP = 360 / N;
const pt = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(200 + r * Math.cos(a)).toFixed(2)},${(200 + r * Math.sin(a)).toFixed(2)}`;
};
const rays = (base, tip, frac) =>
  Array.from({ length: N }, (_, i) => {
    const d = i * STEP;
    const h = STEP * frac;
    return `<polygon points="${pt(tip, d)} ${pt(base, d - h)} ${pt(base, d + h)}"/>`;
  }).join("");
const ARCS = (() => {
  const r = 152;
  const x = (200 + r * Math.cos((130 * Math.PI) / 180)).toFixed(1);
  const y = (200 - r * Math.sin((130 * Math.PI) / 180)).toFixed(1);
  const y2 = (400 - y).toFixed(1);
  const xr = (400 - x).toFixed(1);
  return [`M ${x},${y} A ${r} ${r} 0 0 0 ${x},${y2}`, `M ${xr},${y} A ${r} ${r} 0 0 1 ${xr},${y2}`];
})();
const SUN_RAYS = rays(64, 112, 0.3);

export const mark = (cls = "") =>
  `<svg class="mark ${cls}" viewBox="0 0 400 400" aria-hidden="true" focusable="false">` +
  ARCS.map((d) => `<path class="arc" d="${d}"/>`).join("") +
  `<g class="rays">${SUN_RAYS}</g><circle class="disc" cx="200" cy="200" r="52"/></svg>`;

// The hero version: arcs draw in, rays turn slowly, the dialect names circle around it.
const RING = "KURMANCÎ · SORANÎ · ZAZAKÎ · KURDISH TECH · ";
const emblem = () => `
<svg class="emblem" viewBox="-40 -40 480 480" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="disc-fill" cx="38%" cy="32%" r="75%">
      <stop offset="0" stop-color="#FFE29A"/><stop offset=".5" stop-color="#F2B33D"/><stop offset="1" stop-color="#C47F14"/>
    </radialGradient>
    <path id="ring-path" d="M 4,200 A 196,196 0 1,1 396,200 A 196,196 0 1,1 4,200"/>
  </defs>
  <circle class="orbit" cx="200" cy="200" r="178"/>
  <g class="ring-text"><text><textPath href="#ring-path" textLength="1226" lengthAdjust="spacing">${RING.repeat(2)}</textPath></text></g>
  ${ARCS.map((d) => `<path class="arc" pathLength="1" d="${d}"/>`).join("")}
  <g class="rays-in"><g class="rays">${SUN_RAYS}</g></g>
  <circle class="disc" cx="200" cy="200" r="52" fill="url(#disc-fill)"/>
</svg>`;

// ── Icons (24px, stroked) ────────────────────────────────────────────────────────────────────
const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
  telegram: '<path d="M21 4 3 11.2l6.2 2.3L11.5 20l3.3-4.2 4.7 3.6L21 4Z"/><path d="m9.2 13.5 7.3-5.3"/>',
  github: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  huggingface: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1.9 2.2 5.1 2.2 7 0"/><path d="M9 10h.01M15 10h.01" stroke-width="2.6"/>',
  bot: '<rect x="4" y="8" width="16" height="11" rx="3.5"/><path d="M12 8V4.5M9 13h.01M15 13h.01" stroke-width="2"/><path d="M9.5 16.2h5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  review: '<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9.5 4V3h5v1"/><path d="m9 12.5 2 2 4-4.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  translate: '<path d="M4 6h9M8.5 4v2c0 4-2 7-4.5 8.5M6.5 10c1.2 2 3 3.4 5 4"/><path d="m13 20 3.5-8 3.5 8M14.2 17.5h4.6"/>',
  pen: '<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5 4 20Z"/><path d="m13.5 7 3 3"/>',
  bug: '<rect x="7" y="8" width="10" height="12" rx="5"/><path d="M9 8a3 3 0 0 1 6 0M12 12v8M3.5 13H7M17 13h3.5M4.5 8.5 7.3 10M19.5 8.5 16.7 10M4.5 19l2.8-1.8M19.5 19l-2.8-1.8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
};
const icon = (name, cls = "") =>
  `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

/**
 * The platforms' own marks, filled rather than stroked, because people recognise these
 * by shape alone — a generic glyph for GitHub reads as "code", not as GitHub.
 */
const BRANDS = {
  github:
    '<path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.9 18.3 5.2 18.3 5.2c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"/>',
  huggingface:
    '<path d="M12 2.6a9 9 0 0 0-8.4 12.2c-.4-.3-.9-.4-1.4-.2-.8.3-1 1.3-.6 2.2l1.5 2.8c.5.9 1.4 1.6 2.4 1.8l2.6.5c.3.1.6.1.9.1h5c.3 0 .6 0 .9-.1l2.6-.5c1-.2 1.9-.9 2.4-1.8l1.5-2.8c.4-.9.2-1.9-.6-2.2-.5-.2-1 0-1.4.2A9 9 0 0 0 12 2.6Zm-2.9 6a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Zm5.8 0a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Zm-7 4.9h8.2c.5 0 .8.5.6.9a5.2 5.2 0 0 1-9.4 0c-.2-.4.1-.9.6-.9Z"/>',
  instagram:
    '<path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.3-.1 1.7-.1 4.8-.1Zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.3-.5.2-.9.4-1.2.8-.4.3-.6.7-.8 1.2-.1.4-.3 1-.3 2.1-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1.1.2 1.7.3 2.1.2.5.4.9.8 1.2.3.4.7.6 1.2.8.4.1 1 .3 2.1.3 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.3.5-.2.9-.4 1.2-.8.4-.3.6-.7.8-1.2.1-.4.3-1 .3-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.3-2.1a3.3 3.3 0 0 0-.8-1.2 3.3 3.3 0 0 0-1.2-.8c-.4-.1-1-.3-2.1-.3-1.2-.1-1.6-.1-4.7-.1Zm0 3.1a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.7a3.3 3.3 0 1 0 0 6.5 3.3 3.3 0 0 0 0-6.5Zm5.2-3a1.2 1.2 0 1 1 0 2.3 1.2 1.2 0 0 1 0-2.3Z"/>',
  telegram:
    '<path d="M21.9 4.3 18.9 19c-.2 1-.8 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.2.3-.5.5-1 .5l.3-4.7 8.5-7.7c.4-.3-.1-.5-.6-.2L6.1 13.1l-4.5-1.4c-1-.3-1-1 .2-1.4l17.6-6.8c.8-.3 1.5.2 1.2 1.5Z"/>',
};

const brand = (name) =>
  `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${BRANDS[name]}</svg>`;
const arrow = icon("arrow", "ico-arrow");

const ext = (href) => `href="${href}" target="_blank" rel="noopener"`;

const head = (k, t, lead = "") => `
  <div class="head reveal">
    <span class="kicker">${k}</span>
    <h2>${t}</h2>
    ${lead ? `<p>${lead}</p>` : ""}
  </div>`;

// ── Project cards: each gets a small visual built from real data ─────────────────────────────
const visuals = {
  ferheng: (t) => `
    <div class="search" dir="ltr">${icon("search")}<span>bawermendî<i class="caret"></i></span></div>
    <div class="entry" dir="ltr">
      <div class="entry-word" lang="ku">bawermendî</div>
      <div class="entry-pos" dir="auto">${t.projects.ferheng.pos}</div>
      <div class="entry-ar" lang="ar" dir="rtl">ايمان، دين، اعتقاد، معتقد</div>
      <div class="entry-gloss" lang="ku">• rewşa bawermendbûnê</div>
    </div>`,
  bot: () => `
    <div class="chat" dir="ltr">
      <div class="chat-head">${mark("chat-avatar")}<div><b>Ferhenga Kurdî</b><small>@FerhengKurdiBot</small></div></div>
      <div class="msg me" lang="ar" dir="rtl">ماء</div>
      <div class="msg bot"><b lang="ar">ماء</b> · Wateyên Kurdî:<br>• <span class="lnk">av</span> — Kurmancî<br>• <span class="lnk">ab</span> — Soranî<br>• <span class="lnk">awe</span> — Zazakî</div>
    </div>`,
  corpus: (t) => `
    <div class="share">
      ${["kmr", "ckb", "diq"]
        .map(
          (k) => `<div class="share-row"><span>${t.dialects[k]}</span><span class="track"><i class="bar" style="--w:${Math.max(SITE.share[k], 1.5)}%"></i></span><b>${SITE.share[k]}%</b></div>`,
        )
        .join("")}
      <small>${t.projects.corpus.caption}</small>
    </div>`,
  tokenizers: () => `
    <div class="chips" dir="ltr">
      ${["bpe-32k", "bpe-64k", "unigram-32k", "unigram-64k"].map((n) => `<span class="chip">kurdish-<b>${n}</b></span>`).join("")}
    </div>`,
  metrics: (t) => `
    <div class="big"><span class="big-num">${SITE.numbers.tokenizersMeasured}</span><span class="big-label">${t.projects.metrics.stat}</span></div>`,
  spell: () => `
    <div class="spell" dir="ltr" lang="ku">Ziman <span class="typo">nasnemaya<span class="fix">nasnameya</span></span> mirovan e.</div>`,
  kurdle: () => `
    <div class="tiles" dir="ltr" lang="ku">
      ${[["Z", "ok"], ["I", "miss"], ["M", "near"], ["A", "ok"], ["N", "ok"]].map(([c, s], i) => `<span class="tile ${s}" style="--i:${i}">${c}</span>`).join("")}
    </div>`,
  keyboard: () => `
    <div class="keys" dir="ltr" lang="ku">${["ê", "î", "û", "ş", "ç"].map((k) => `<kbd class="key">${k}</kbd>`).join("")}</div>`,
};

const PROJECTS = [
  ["ferheng", "live", L.ferheng],
  ["bot", "live", L.bot],
  ["corpus", "data", L.corpus],
  ["tokenizers", "data", L.tokenizers],
  ["metrics", "code", L.metrics],
  ["spell", "code", L.spell],
  ["kurdle", "live", L.kurdle],
  ["keyboard", "code", L.keyboard],
];

const card = (t, [key, tag, href], i) => {
  const p = t.projects[key];
  return `
  <article class="card card--${key} reveal" style="--d:${(i % 3) * 90}ms">
    <div class="card-visual">${visuals[key](t)}</div>
    <div class="card-body">
      <div class="card-top"><h3>${p.name}</h3><span class="tag tag--${tag}">${t.work.tags[tag]}</span></div>
      <p>${p.desc}</p>
      <a class="card-link" ${ext(href)}>${p.cta} ${arrow}</a>
    </div>
  </article>`;
};

// ── Sections ─────────────────────────────────────────────────────────────────────────────────
/** Where to find us, as icon-only links. Labelled, since an icon alone names nothing. */
const ACCOUNTS = [
  ["github", "GitHub", L.github],
  ["huggingface", "Hugging Face", L.huggingface],
  ["instagram", "Instagram", L.instagram],
  ["telegram", "Telegram", L.telegram],
];

const accounts = (t, cls = "") => `
  <div class="social ${cls}" role="group" aria-label="${t.nav.accounts}">
    ${ACCOUNTS.map(([ic, label, href]) => `<a ${ext(href)} aria-label="${label}" title="${label}">${brand(ic)}</a>`).join("")}
  </div>`;

/** `sub` is the sub-page being shown ("" for the home page), so the language switch stays on it. */
const nav = (t, lang, sub = "") => {
  const contrib = `${lang.path}${SITE.pages.contributors}`;
  const here = sub === SITE.pages.contributors ? ' aria-current="page"' : "";
  return `
<header class="nav">
  <div class="wrap nav-in">
    <a class="brand" href="${lang.path}" aria-label="Kurdish Tech">${mark()}<span>Kurdish Tech</span></a>
    <nav class="nav-links" id="nav-links" aria-label="${t.nav.menu}">
      <a href="${lang.path}#work">${t.nav.work}</a>
      <a href="${lang.path}#mission">${t.nav.mission}</a>
      <a href="${contrib}"${here}>${t.contributors.nav}</a>
      <a href="${lang.path}#contact">${t.nav.contact}</a>
      <a class="nav-cta" href="${contrib}#ways">${t.contributors.cta}</a>
      ${accounts(t)}
      <div class="lang" role="group" aria-label="${t.nav.lang}">
        ${LANGS.map((l) => `<a href="${l.path}${sub}" hreflang="${l.code}" lang="${l.code}" title="${l.label}"${l.code === lang.code ? ' aria-current="page"' : ""}>${l.short}</a>`).join("")}
      </div>
    </nav>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="${t.nav.menu}"><span></span><span></span></button>
  </div>
</header>`;
};

const hero = (t) => `
<section class="hero" id="top">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="hero-glow" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <span class="kicker">${t.hero.kicker}</span>
      <h1>${t.hero.title}</h1>
      <p class="lead">${t.hero.lead}</p>
      <div class="actions">
        <a class="btn btn-gold" href="#work">${t.hero.cta1} ${arrow}</a>
        <a class="btn btn-ghost" ${ext(L.bot)}>${icon("telegram")} ${t.hero.cta2}</a>
      </div>
    </div>
    <div class="hero-art"><div class="hero-art-in">${emblem()}</div></div>
  </div>
</section>`;

const MARQUEE = ["ziman", "زمان", "roj", "ڕۆژ", "pirtûk", "کتێب", "hêvî", "هیوا", "ronahî", "ڕووناکی", "av", "ئاو", "dil", "دڵ", "zanîn", "زانین", "ferheng", "فەرهەنگ", "çiya", "چیا"];
const marquee = () => {
  const items = MARQUEE.map((w) => (/[؀-ۿ]/.test(w) ? `<span class="w-ar" lang="ckb" dir="rtl">${w}</span>` : `<span lang="ku">${w}</span>`)).join('<i aria-hidden="true">✦</i>');
  return `<div class="marquee" dir="ltr" aria-hidden="true"><div class="marquee-track"><div>${items}<i>✦</i></div><div>${items}<i>✦</i></div></div></div>`;
};

const stat = (value, display, label, opts = {}, i = 0) => `
  <div class="stat reveal" style="--d:${i * 90}ms">
    <div class="stat-num"><span data-count="${value}" data-dec="${opts.dec || 0}">${display}</span>${opts.suffix ? `<span class="suf">${opts.suffix}</span>` : ""}</div>
    <div class="stat-label">${label}</div>
  </div>`;

const stats = (t) => {
  const n = SITE.numbers;
  return `
<section class="stats" aria-label="${t.stats.kicker}">
  <div class="wrap">
    <span class="kicker reveal">${t.stats.kicker}</span>
    <div class="stats-grid">
      ${stat(n.words, fmt(n.words), t.stats.words, {}, 0)}
      ${stat((n.docs / 1e6).toFixed(1), (n.docs / 1e6).toFixed(1), t.stats.docs, { dec: 1, suffix: t.stats.million }, 1)}
      ${stat(Math.round(n.corpusWords / 1e6), Math.round(n.corpusWords / 1e6), t.stats.corpusWords, { suffix: t.stats.million }, 2)}
      ${stat(n.dialects, n.dialects, t.stats.dialects, {}, 3)}
    </div>
  </div>
</section>`;
};

const work = (t) => `
<section class="section" id="work">
  <div class="wrap">
    ${head(t.work.kicker, t.work.title, t.work.lead)}
    <div class="bento">${PROJECTS.map((p, i) => card(t, p, i)).join("")}</div>
  </div>
</section>`;

const tokens = (t) => {
  const max = 7;
  const block = (key) => {
    const f = SITE.fertility[key];
    const rows = [
      ["GPT-4", f.gpt4, false],
      ["GPT-4o", f.gpt4o, false],
      [t.tokens.ours, f.ours, true],
    ];
    return `
    <div class="tok reveal">
      <div class="tok-head"><h3>${t.dialects[key]}</h3><span class="tok-x">${(f.gpt4 / f.ours).toFixed(1)}×<small>${t.tokens.fewer}</small></span></div>
      ${rows
        .map(
          ([name, v, ours]) => `<div class="tok-row${ours ? " is-ours" : ""}"><span class="tok-name">${name}</span><span class="track"><i class="bar" style="--w:${((v / max) * 100).toFixed(1)}%"></i></span><b>${v.toFixed(2)}</b></div>`,
        )
        .join("")}
      <div class="tok-unit">${t.tokens.unit}</div>
    </div>`;
  };
  return `
<section class="section band" id="tokens">
  <div class="wrap">
    ${head(t.tokens.kicker, t.tokens.title, t.tokens.lead)}
    <div class="tok-grid">${block("kmr")}${block("ckb")}</div>
    <p class="note reveal">${t.tokens.note} <a ${ext(L.metrics)}>${t.tokens.method} ${arrow}</a></p>
  </div>
</section>`;
};

const mission = (t) => `
<section class="section" id="mission">
  <div class="wrap">
    <span class="kicker reveal">${t.mission.kicker}</span>
    <p class="statement reveal">${t.mission.statement}</p>
    <div class="pillars">
      ${t.mission.pillars
        .map(
          (p, i) => `
        <div class="pillar reveal" style="--d:${i * 90}ms">
          <span class="num">0${i + 1}</span>
          <h3>${p.title}${p.next ? `<span class="badge-next">${t.roadmap.next}</span>` : ""}</h3>
          <p>${p.body}</p>
        </div>`,
        )
        .join("")}
    </div>

    <h3 class="sub reveal">${t.roadmap.title}</h3>
    <div class="roadmap">
      ${[
        ["done", t.roadmap.done, t.roadmap.doneItems],
        ["next", t.roadmap.next, t.roadmap.nextItems],
      ]
        .map(
          ([k, title, items], i) => `
        <div class="road road--${k} reveal" style="--d:${i * 90}ms">
          <h4><span class="dot dot--${k}">${k === "done" ? icon("check") : ""}</span>${title}</h4>
          <ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>`,
        )
        .join("")}
    </div>

    <h3 class="sub reveal">${t.values.title}</h3>
    <ol class="values">
      ${t.values.items.map((v, i) => `<li class="reveal" style="--d:${(i % 3) * 80}ms"><span>0${i + 1}</span>${v}</li>`).join("")}
    </ol>
  </div>
</section>`;

const join = (t, lang) => `
<section class="section" id="join">
  <div class="wrap">
    <div class="join reveal">
      ${mark("join-mark")}
      <span class="kicker">${t.join.kicker}</span>
      <h2>${t.join.title}</h2>
      <p>${t.join.lead}</p>
      <ul class="roles">${t.join.roles.map((r) => `<li>${r}</li>`).join("")}</ul>
      <div class="actions">
        <a class="btn btn-gold" href="${lang.path}${SITE.pages.contributors}">${t.contributors.join} ${arrow}</a>
        <a class="btn btn-ghost" ${ext(L.github)}>${icon("github")} ${t.join.github}</a>
        <a class="btn btn-ghost" ${ext(L.telegram)}>${icon("telegram")} ${t.join.telegram}</a>
      </div>
    </div>
  </div>
</section>`;

const contact = (t) => {
  const items = [
    // Only shown once an address is set in site.mjs.
    ...(SITE.email ? [["mail", t.contact.email, SITE.email, `href="mailto:${SITE.email}"`]] : []),
    ["instagram", t.contact.instagram, "@kurdishtech_org", ext(L.instagram)],
    ["telegram", t.contact.telegram, "@KurdishTechOrg", ext(L.telegram)],
    ["github", t.contact.github, "Kurdish-Tech", ext(L.github)],
    ["huggingface", t.contact.huggingface, "kurdish-tech", ext(L.huggingface)],
    ["bot", t.contact.bot, "@FerhengKurdiBot", ext(L.bot)],
  ];
  return `
<section class="section" id="contact">
  <div class="wrap">
    ${head(t.contact.kicker, t.contact.title, t.contact.lead)}
    <div class="contact-grid">
      ${items
        .map(
          ([ic, label, handle, attrs], i) => `
        <a class="contact-item reveal" style="--d:${(i % 3) * 80}ms" ${attrs}>
          <span class="ico-wrap">${icon(ic)}</span>
          <span><small>${label}</small><strong><bdi>${handle}</bdi></strong></span>
          <span class="go">${arrow}</span>
        </a>`,
        )
        .join("")}
    </div>
  </div>
</section>`;
};

const footer = (t, lang, sub = "") => `
<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <div>
        <a class="brand" href="${lang.path}" aria-label="Kurdish Tech">${mark()}<span>Kurdish Tech</span></a>
        <p class="footer-tag">${t.footer.tagline}</p>
      </div>
      <blockquote class="quote"><span lang="ku">“Ziman nasnameya mirovan e.”</span>${t.footer.quote ? `<small>${t.footer.quote}</small>` : ""}</blockquote>
    </div>
    <div class="footer-bottom">
      <span>© ${SITE.year} Kurdish Tech · ${t.footer.rights}</span>
      <span class="footer-links">
        ${LANGS.map((l) => `<a href="${l.path}${sub}" hreflang="${l.code}" lang="${l.code}">${l.label}</a>`).join("")}
        <a href="#top">${t.footer.top} ↑</a>
      </span>
    </div>
  </div>
</footer>`;

const SKIP = { ku: "Here naverokê", ar: "انتقل إلى المحتوى", en: "Skip to content" };

/**
 * The dictionary used to live at the root of this origin, so every word link the
 * Telegram bot has ever sent looks like `kurdish-tech.github.io/#/w/ku/av`, and the
 * installed app opens the root too. Forward both to where the dictionary lives now,
 * before anything renders. Runs on the root page only — the other languages were
 * never the dictionary. The target is origin-relative so it holds on localhost and
 * behind a custom domain, not just on github.io.
 */
const FERHENG_PATH = new URL(SITE.links.ferheng).pathname;
const LEGACY_REDIRECT = `(function(){try{
var p=location.pathname;if(p!=="/"&&p!=="/index.html")return;
var h=location.hash;
if(h.slice(0,2)==="#/"){location.replace("${FERHENG_PATH}"+h);return}
if(matchMedia("(display-mode: standalone)").matches)location.replace("${FERHENG_PATH}")
}catch(e){}})()`;

const document = ({ t, lang, assets, body, sub = "", path = lang.path + sub, noindex = false }) => {
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Kurdish Tech",
    url: SITE.url,
    logo: `${SITE.url}/brand/kurdish-tech-instagram-1080.png`,
    ...(SITE.email ? { email: SITE.email } : {}),
    description: t.meta.description,
    sameAs: [L.github, L.huggingface, L.instagram, L.telegram],
  };
  return `<!doctype html>
<html lang="${lang.code}" dir="${lang.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>${LEGACY_REDIRECT}</script>
<title>${t.meta.title}</title>
<meta name="description" content="${t.meta.description}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE.url}${path}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${SITE.url}${l.path}${sub}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${SITE.url}/${sub}">`}
<meta name="theme-color" content="#0B0D12">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kurdish Tech">
<meta property="og:title" content="${t.meta.title}">
<meta property="og:description" content="${t.meta.description}">
<meta property="og:url" content="${SITE.url}${path}">
<meta property="og:image" content="${SITE.url}/og/${lang.og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&family=Manrope:wght@400..800&family=Vazirmatn:wght@400..800&display=swap">
<link rel="stylesheet" href="/assets/styles.css?v=${assets.css}">
<script>document.documentElement.classList.add("js")</script>
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
</head>
<body>
<a class="skip" href="#main">${SKIP[lang.code]}</a>
${body}
<script src="/assets/main.js?v=${assets.js}" defer></script>
</body>
</html>
`;
};

export const renderPage = (t, lang, assets) =>
  document({
    t,
    lang,
    assets,
    body: `${nav(t, lang)}
<main id="main">
${hero(t)}
${marquee()}
${stats(t)}
${work(t)}
${tokens(t)}
${mission(t)}
${join(t, lang)}
${contact(t)}
</main>
${footer(t, lang)}`,
  });

// ── Contributors page ────────────────────────────────────────────────────────────────────────
const contribHero = (c) => `
<section class="phero" id="top">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="hero-glow" aria-hidden="true"></div>
  <div class="wrap phero-in">
    <span class="kicker">${c.hero.kicker}</span>
    <h1>${c.hero.title}</h1>
    <p class="lead">${c.hero.lead}</p>
    <div class="actions">
      <a class="btn btn-gold" href="#ways">${c.hero.primary} ${arrow}</a>
      <a class="btn btn-ghost" href="#people">${c.hero.secondary}</a>
    </div>
  </div>
</section>`;

const person = (p) => `
  <article class="person reveal">
    <div class="person-top">
      <span class="avatar" aria-hidden="true">${p.initials}</span>
      <div>
        <h3>${p.name}</h3>
        <p class="person-org">${p.org}</p>
      </div>
    </div>
    <ul class="person-tags">
      <li class="is-role">${p.role}</li>
      <li>${p.dialect}</li>
    </ul>
    <p class="person-body">${p.body}</p>
    <div class="person-stats">
      ${p.stats.map(([n, label]) => `<div><b data-count="${n}">${n}</b><span>${label}</span></div>`).join("")}
    </div>
    <a class="card-link person-link" ${ext(L[p.link])}>${p.linkLabel} ${arrow}</a>
  </article>`;

const people = (c) => `
<section class="section section--tight" id="people">
  <div class="wrap">
    ${head(c.people.kicker, c.people.title, c.people.lead)}
    <div class="people">
      ${c.people.list.map(person).join("")}
      <a class="seat reveal" style="--d:120ms" href="#start">
        <span class="seat-ring">${icon("plus")}</span>
        <h3>${c.people.seat.title}</h3>
        <p>${c.people.seat.body}</p>
        <span class="more">${c.people.seat.cta} ${arrow}</span>
      </a>
    </div>
  </div>
</section>`;

/** Each way in: its icon, where its button goes, and the button's label key (default: "message us"). */
const WAYS = [
  ["review", "review", L.instagramDm],
  ["voice", "mic", L.commonVoice],
  ["code", "github", L.github],
  ["translate", "translate", L.instagramDm],
  ["design", "pen", L.instagramDm],
  ["test", "bug", L.instagramDm],
];

const ways = (c) => `
<section class="section band" id="ways">
  <div class="wrap">
    ${head(c.ways.kicker, c.ways.title, c.ways.lead)}
    <div class="ways">
      ${WAYS.map(([key, ic, href], i) => {
        const w = c.ways.items[key];
        return `
      <a class="way reveal" style="--d:${(i % 3) * 90}ms" ${ext(href)}>
        <span class="ico-wrap">${icon(ic)}</span>
        <h3>${w.title}</h3>
        <p>${w.body}</p>
        <span class="more">${w.cta || c.ways.message} ${arrow}</span>
      </a>`;
      }).join("")}
    </div>
  </div>
</section>`;

const steps = (c) => `
<section class="section" id="start">
  <div class="wrap">
    ${head(c.steps.kicker, c.steps.title)}
    <ol class="steps">
      ${c.steps.items.map((s, i) => `<li class="reveal" style="--d:${i * 110}ms"><span class="step-num">0${i + 1}</span><h3>${s.title}</h3><p>${s.body}</p></li>`).join("")}
    </ol>
    <div class="join cta-band reveal">
      ${mark("join-mark")}
      <h2>${c.band.title}</h2>
      <p>${c.band.body}</p>
      <div class="actions">
        <a class="btn btn-gold" ${ext(L.instagramDm)}>${brand("instagram")} ${c.band.primary}</a>
        <a class="btn btn-ghost" ${ext(L.github)}>${icon("github")} GitHub</a>
        <a class="btn btn-ghost" ${ext(L.telegram)}>${icon("telegram")} Telegram</a>
      </div>
    </div>
  </div>
</section>`;

export const renderContributors = (t, lang, assets) => {
  const c = t.contributors;
  const sub = SITE.pages.contributors;
  return document({
    t: { ...t, meta: c.meta },
    lang,
    assets,
    sub,
    body: `${nav(t, lang, sub)}
<main id="main" class="page-contrib">
${contribHero(c)}
${people(c)}
${ways(c)}
${steps(c)}
</main>
${footer(t, lang, sub)}`,
  });
};

export const renderNotFound = (t, lang, assets) =>
  document({
    t: { ...t, meta: { ...t.meta, title: `${t.notFound.title} · Kurdish Tech` } },
    lang,
    assets,
    path: "/404",
    noindex: true,
    body: `${nav(t, lang)}
<main id="main" class="nf">
  <div class="wrap nf-in">
    <div class="nf-mark">${mark()}</div>
    <span class="kicker">404</span>
    <h1>${t.notFound.title}</h1>
    <p class="lead">${t.notFound.body}</p>
    <div class="actions"><a class="btn btn-gold" href="${lang.path}">${t.notFound.home} ${arrow}</a></div>
  </div>
</main>`,
  });
