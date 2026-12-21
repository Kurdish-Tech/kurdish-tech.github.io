// Everything a page links to or counts lives here, so moving a project to its own
// subdomain (ferheng.kurdishtech.org, bot.kurdishtech.org, ...) is a one-line change.
export const SITE = {
  // GitHub Pages for the organisation, served at the root of this origin.
  // Behind a custom domain later, this and the links below are all that change.
  url: "https://kurdish-tech.github.io",
  // Set this to the address you want public and the contact card appears; null hides it.
  email: null,
  links: {
    // The dictionary moved off the root to make room for this site; see public/sw.js.
    ferheng: "https://kurdish-tech.github.io/ferheng/",
    bot: "https://t.me/FerhengKurdiBot",
    corpus: "https://huggingface.co/datasets/kurdish-tech/KurdishCorpus-clean",
    grammarEval: "https://huggingface.co/datasets/kurdish-tech/kurdish-grammar-eval",
    tokenizers: "https://huggingface.co/kurdish-tech",
    metrics: "https://github.com/Kurdish-Tech/kurdish-nlp-metrics",
    spell: "https://github.com/Kurdish-Tech/kurdish-spell-checker-extension",
    kurdle: "https://kurdish-tech.github.io/kurdle/",
    keyboard: "https://github.com/Kurdish-Tech/kurdish-kurmanci-keyboard-layout",
    github: "https://github.com/Kurdish-Tech",
    huggingface: "https://huggingface.co/kurdish-tech",
    instagram: "https://www.instagram.com/kurdishtech_org/",
    // Opens a DM with the account in the app (or after sign-in on the web).
    instagramDm: "https://ig.me/m/kurdishtech_org",
    telegram: "https://t.me/KurdishTechOrg",
    commonVoice: "https://commonvoice.mozilla.org/kmr",
  },
  // Sub-pages, relative to each language's root (/, /ar/, /en/).
  pages: { contributors: "contributors/" },
  // Measured numbers. Sources: Ferheng README, KurdishCorpus-clean card, kurdish-nlp-metrics README.
  numbers: {
    words: 456639,
    docs: 2734857,
    corpusWords: 827842147,
    dialects: 3,
    tokenizersMeasured: 8,
  },
  // Share of corpus words per dialect (%).
  share: { kmr: 73.0, ckb: 26.5, diq: 0.6 },
  // Tokens per word on held-out text; "ours" is kurdish-unigram-64k.
  fertility: {
    kmr: { gpt4: 2.61, gpt4o: 2.36, ours: 1.39 },
    ckb: { gpt4: 6.94, gpt4o: 3.98, ours: 1.63 },
  },
  year: 2026,
};

export const LANGS = [
  { code: "ku", path: "/", dir: "ltr", label: "Kurdî", short: "KU", og: "og-ku.png" },
  { code: "ar", path: "/ar/", dir: "rtl", label: "العربية", short: "ع", og: "og-ar.png" },
  { code: "en", path: "/en/", dir: "ltr", label: "English", short: "EN", og: "og-en.png" },
];
