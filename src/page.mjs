import { SITE, LANGS } from "./site.mjs";

const L = SITE.links;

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

const ext = (href) => `href="${href}" target="_blank" rel="noopener"`;
const ICON = {
  arrow: '<path class="flip" d="M7 17 17 7M8.5 7H17v8.5"/>',
  sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5ZM15.5 9a4 4 0 0 1 0 6M18.3 6.2a8 8 0 0 1 0 11.6"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path class="m1" d="M4 8.5h16"/><path class="m2" d="M4 15.5h16"/>',
  plus: '<path d="M5 12h14"/><path class="v" d="M12 5v14"/>',
};
const icon = (k) => `<svg class="i i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON[k]}</svg>`;
const go = (href, label, cls = "go") => `<a class="${cls}" ${/^https?:/.test(href) ? ext(href) : `href="${href}"`}>${label}${icon("arrow")}</a>`;

/** The logo's sun, half below the horizon. Each ray is its own element so it can stretch like a voice. */
const horizon = () => `
<svg class="horizon" viewBox="-160 -134 320 134" aria-hidden="true" focusable="false">
  ${[-1, 1].map((d) => `<path class="arc" d="M ${97.7 * d},-116.4 A 152 152 0 0 ${d > 0 ? 1 : 0} ${152 * d},0"/>`).join("")}
  ${Array.from({ length: 11 }, (_, i) => `<g transform="rotate(${((i - 5) * STEP).toFixed(2)})"><path class="ray" style="--i:${i}" d="M0-112 5.74-64H-5.74Z"/></g>`).join("")}
  <circle class="disc" r="52"/>
</svg>`;

// ── Header and footer ────────────────────────────────────────────────────────────────────────
/** `sub` is the sub-page being shown ("" for the home page), so the language switch stays on it. */
const langs = (lang, sub) =>
  LANGS.map((l) => `<a href="${l.path}${sub}" hreflang="${l.code}" lang="${l.code}" aria-label="${l.label}"${l.code === lang.code ? ' aria-current="page"' : ""}><span class="long">${l.label}</span><span class="short" aria-hidden="true">${l.short}</span></a>`).join("");

const header = (t, lang, sub = "") => {
  const links = `
    <a href="${lang.path}#work">${t.nav.work}</a>
    <a href="${lang.path}${SITE.pages.contributors}"${sub === SITE.pages.contributors ? ' aria-current="page"' : ""}>${t.nav.people}</a>
    <a href="#contact">${t.nav.contact}</a>`;
  return `
<header class="top">
  <a class="brand" href="${lang.path}">${mark()}<span>Kurdish Tech</span></a>
  <nav class="links" aria-label="${t.nav.menu}">${links}
  </nav>
  <div class="langs" role="group" aria-label="${t.nav.lang}">${langs(lang, sub)}</div>
  <details class="menu">
    <summary aria-label="${t.nav.menu}">${icon("menu")}</summary>
    <nav class="sheet" aria-label="${t.nav.menu}">${links}
      ${horizon()}
    </nav>
  </details>
</header>`;
};

const footer = (t, sun = true) => `
<footer class="night foot" id="contact">
  <div class="wrap">
    <h2>${t.contact.title}</h2>
    <ul class="contacts">
      ${[
        [t.contact.instagram, "@kurdishtech_org", L.instagram],
        [t.contact.telegram, "@KurdishTechOrg", L.telegram],
        [t.contact.github, "Kurdish-Tech", L.github],
        [t.contact.huggingface, "kurdish-tech", L.huggingface],
      ]
        .map(([label, handle, href]) => `<li><a ${ext(href)}><b>${label}</b><bdi dir="ltr">${handle}</bdi>${icon("arrow")}</a></li>`)
        .join("")}
    </ul>
    <p class="legal">${t.footer.tagline} ${t.footer.rights}<br><bdi dir="ltr">© ${SITE.year} Kurdish Tech</bdi></p>
  </div>
  ${sun ? horizon() : ""}
</footer>`;

// ── Home: the sun ────────────────────────────────────────────────────────────────────────────
// Words the sun can say: recordings already checked by ear for Ferheng's own listen button.
const SPOKEN = [["roj", "شمس", "roj"], ["azadî", "حرية", "azadi"], ["ziman", "لغة", "ziman"], ["deng", "صوت", "deng"], ["jiyan", "حياة", "jiyan"], ["hêvî", "أمل", "hevi"], ["welat", "وطن", "welat"]];
// The ring around it: entries of the dictionary in its three dialects.
const RING = "azadî ئازادی deng zıwan وشە baran باران hêvî çiya ziman گوڵ gul astare ئەستێرە evîn ژیان jiyan şewe شەو stran welat وڵات xewn bihar بەهار dest dil دڵ roşn ferheng";

// Tokens per word. Rounded up, the six bars need 3+3+2 + 7+4+2 = 21 pieces: one for each ray of the logo,
// so on scroll the rays come down and become the chart. src/main.js places them.
const bars = (t) =>
  [["kmr", SITE.fertility.kmr], ["ckb", SITE.fertility.ckb]].map(([d, f]) => [t.dialects[d], [["GPT-4", f.gpt4], ["GPT-4o", f.gpt4o], [t.tokens.ours, f.ours]]]);

const stage = (t) => `
<section class="stage night" id="top">
  <div class="pin">
    ${mark("still")}
    <canvas aria-hidden="true" data-ring="${RING}"></canvas>
    <div class="hero">
      <h1>${t.hero.title}</h1>
      <p>${t.hero.lead}</p>
      ${go(L.ferheng, t.projects.ferheng.cta, "btn")}
    </div>
    <button class="say" type="button" data-label="${t.search.listen}" aria-label="${t.search.listen}: roj">${icon("sound")}<b lang="ku">roj</b><i lang="ar" dir="rtl">شمس</i></button>
    <div class="words" role="group" aria-label="${t.search.listen}">${SPOKEN.map(([w, ar, f], i) => `<button type="button" lang="ku" data-ar="${ar}" data-src="/audio/${f}.mp3" aria-pressed="${i === 0}">${w}</button>`).join("")}</div>
    <div class="tok" id="tokens">
      <h2>${t.tokens.title}</h2>
      <p>${t.tokens.lead}</p>
      <div class="cut" lang="ku" aria-hidden="true"><bdi>GPT-4o</bdi><div>${["p", "ê", "ş", "ve", "ç", "ûn"].map((x) => `<span>${x}</span>`).join("")}</div><bdi>Kurdish Tech</bdi><div class="us"><span>pêşveçûn</span></div></div>
      <small>${t.tokens.note} <a ${ext(L.metrics)}>${t.tokens.method}</a></small>
      <table class="data"><caption>${t.tokens.unit}</caption>${bars(t).map(([d, r]) => `<tbody><tr><th colspan="2" scope="rowgroup">${d}</th></tr>${r.map(([n, v]) => `<tr><td><bdi>${n}</bdi></td><td>${v.toFixed(2)}</td></tr>`).join("")}</tbody>`).join("")}</table>
    </div>
    <div class="labs" aria-hidden="true">${bars(t).map(([d, r]) => `<div class="lab g">${d}</div>` + r.map(([n, v], i) => `<div class="lab n${i === 2 ? " us" : ""}"><bdi>${n}</bdi></div><div class="lab v${i === 2 ? " us" : ""}" data-v="${v}">${v.toFixed(2)}</div>`).join("")).join("")}<div class="lab u">${t.tokens.unit}</div></div>
  </div>
</section>`;

// ── Home: the dictionary, working right here ─────────────────────────────────────────────────
// The same seven words in the three dialects. Every one is a Ferheng entry and links to it.
const TRIO = [["ziman", "زمان", "zıwan", "لغة"], ["av", "ئاو", "awe", "ماء"], ["heyv", "مانگ", "aşme", "قمر"], ["şev", "شەو", "şewe", "ليل"], ["berf", "بەفر", "vewre", "ثلج"], ["bihar", "بەهار", "wesar", "ربيع"], ["çav", "چاو", "çım", "عين"]];
const DIALECT = [["ku", "ku"], ["sor", "ckb"], ["zza", "diq"]];
const entry = (d, w) => `${L.ferheng}#/w/${d}/${encodeURIComponent(w)}`;

const dictionary = (t, assets) => `
<div class="dict night" data-index="/assets/words.json?v=${assets.words}" data-ferheng="${L.ferheng}" data-names='${JSON.stringify({ ku: t.dialects.kmr, sor: t.dialects.ckb, zza: t.dialects.diq })}'>
  <div class="ask">
    <h3>${t.projects.ferheng.name}</h3>
    <p>${t.projects.ferheng.desc}</p>
    <form class="find" role="search" action="${L.ferheng}">
      ${icon("search")}<input type="text" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="${t.search.placeholder}" placeholder="${t.search.placeholder}">
      <button type="button" class="clear" aria-label="${t.search.clear}" hidden>${icon("close")}</button>
    </form>
    ${go(L.ferheng, t.projects.ferheng.cta)}
  </div>
  <div class="answer">
    <table class="trio">
      <thead><tr><th scope="col">${t.dialects.kmr}</th><th scope="col">${t.dialects.ckb}</th><th scope="col">${t.dialects.diq}</th><th scope="col">${t.search.meaning}</th></tr></thead>
      <tbody>${TRIO.map((r) => `<tr>${DIALECT.map(([d, code], i) => `<td><a href="${entry(d, r[i])}" lang="${code}"><bdi>${r[i]}</bdi></a></td>`).join("")}<td lang="ar">${r[3]}</td></tr>`).join("")}</tbody>
    </table>
    <div class="found" role="status" aria-live="polite" data-missing="${t.search.missing}" hidden></div>
  </div>
</div>`;

// ── Home: everything else we made ────────────────────────────────────────────────────────────
// Real captures: [width, height, colour behind it].
const SHOTS = { kurdle: [740, 830, "gold"], spell: [1651, 586, "ink"], keyboard: [1044, 312, "red"], bot: [800, 768, "gold"], corpus: [1237, 778, "mist"], tokenizers: [1134, 722, "red"], metrics: [684, 503, "gold"] };
const shot = (t, k, alt = t.alt[k]) => `<img src="/img/${k}.webp" width="${SHOTS[k][0]}" height="${SHOTS[k][1]}" alt="${alt}" loading="lazy" decoding="async">`;

const work = (t, assets) => `
<section class="work wrap" id="work">
  <div class="head">
    <h2>${t.work.title}</h2>
    <p>${t.work.lead}</p>
  </div>
  ${dictionary(t, assets)}
  <div class="made">
    <div class="list">${Object.keys(SHOTS)
      .map(
        (k, i) => `
      <article class="p${i === 0 ? " on" : ""}" data-k="${k}">
        <h3><button type="button" aria-expanded="${i === 0}" aria-controls="p-${k}"><span>${t.projects[k].name}</span>${icon("plus")}</button></h3>
        <div class="b" id="p-${k}"><div>
          <figure class="bg-${SHOTS[k][2]}">${shot(t, k)}</figure>
          <p>${t.projects[k].desc}</p>
          ${go(L[k], t.projects[k].cta)}
        </div></div>
      </article>`,
      )
      .join("")}
    </div>
    <div class="view" aria-hidden="true">${Object.keys(SHOTS).map((k, i) => `<figure class="bg-${SHOTS[k][2]}${i === 0 ? " on" : ""}" data-k="${k}">${shot(t, k, "")}</figure>`).join("")}</div>
  </div>
</section>`;

// ── People ───────────────────────────────────────────────────────────────────────────────────
const person = (p, full) => `
<article class="person">
  <h3>${p.name}</h3>
  <p class="role">${p.role}<br>${p.org}</p>
  ${full ? `<p>${p.body}</p>${go(L[p.link], p.linkLabel)}` : ""}
</article>`;

const people = (t, lang) => {
  const c = t.contributors;
  const url = `${lang.path}${SITE.pages.contributors}`;
  return `
<section class="people wrap" id="people">
  <div>
    <h2>${c.title}</h2>
    <p>${c.lead}</p>
    <p class="acts"><a class="btn dark" href="${url}#ways">${c.join}${icon("arrow")}</a><a class="go" href="${url}">${c.all}</a></p>
  </div>
  <div>${c.people.list.map((p) => person(p, false)).join("")}</div>
</section>`;
};

const mission = (t) => `
<section class="mission wrap" id="mission">
  <h2>${t.mission.title}</h2>
  <p class="big">${t.mission.statement}</p>
  <div class="next"><b>${t.work.next}</b>${t.work.nextItems.map((x) => `<span>${x}</span>`).join("")}</div>
</section>`;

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
<script>${LEGACY_REDIRECT};document.documentElement.classList.add("js")</script>
<title>${t.meta.title}</title>
<meta name="description" content="${t.meta.description}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE.url}${path}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${SITE.url}${l.path}${sub}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${SITE.url}/${sub}">`}
<meta name="theme-color" content="#14171f">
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Beiruti:wght@600;700&family=Vazirmatn:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/assets/styles.css?v=${assets.css}">
<script defer src="/assets/main.js?v=${assets.js}"></script>
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
</head>
<body>
<a class="skip" href="#main">${SKIP[lang.code]}</a>
${body}
</body>
</html>
`;
};

export const renderPage = (t, lang, assets) =>
  document({
    t,
    lang,
    assets,
    body: `${header(t, lang)}
<main id="main">
${stage(t)}
${work(t, assets)}
${mission(t)}
${people(t, lang)}
</main>
${footer(t)}`,
  });

// ── Contributors page ────────────────────────────────────────────────────────────────────────
// Where each way to help leads. The rest start with a message to us.
const WAY_LINKS = { voice: L.commonVoice, code: L.github };

const dawn = (title, lead, action) => `
<section class="dawn night">
  <div class="wrap">
    <h1>${title}</h1>
    <p>${lead}</p>
    ${action}
  </div>
  ${horizon()}
</section>`;

export const renderContributors = (t, lang, assets) => {
  const c = t.contributors;
  const sub = SITE.pages.contributors;
  return document({
    t: { ...t, meta: c.meta },
    lang,
    assets,
    sub,
    body: `${header(t, lang, sub)}
<main id="main">
${dawn(c.title, c.lead, `<a class="btn" href="#ways">${c.cta}</a>`)}
<section class="people wrap" id="people">
  <div>
    <h2>${c.people.title}</h2>
    <p>${c.people.lead}</p>
  </div>
  <div>${c.people.list.map((p) => person(p, true)).join("")}</div>
</section>
<section class="ways wrap" id="ways">
  <div class="head">
    <h2>${c.ways.title}</h2>
    <p>${c.ways.lead}</p>
  </div>
  <div class="six">
    ${Object.entries(c.ways.items)
      .map(
        ([k, w]) => `<article>
      <h3>${w.title}</h3>
      <p>${w.body}</p>
      ${WAY_LINKS[k] ? go(WAY_LINKS[k], w.cta) : go(L.instagramDm, c.ways.message)}
    </article>`,
      )
      .join("\n    ")}
  </div>
</section>
<section class="wrap">
  <div class="start night">
    <h2>${c.start.title}</h2>
    <p>${c.start.body}</p>
    ${go(L.instagramDm, c.start.cta, "btn")}
  </div>
</section>
</main>
${footer(t)}`,
  });
};

// ── 404 ──────────────────────────────────────────────────────────────────────────────────────
export const renderNotFound = (t, lang, assets) =>
  document({
    t: { ...t, meta: { ...t.meta, title: `${t.notFound.title} · Kurdish Tech` } },
    lang,
    assets,
    noindex: true,
    body: `${header(t, lang)}
<main id="main">
${dawn(t.notFound.title, t.notFound.body, `<a class="btn" href="${lang.path}">${t.notFound.home}</a>`)}
</main>
${footer(t, false)}`,
  });
