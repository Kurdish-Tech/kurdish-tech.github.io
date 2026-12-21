export default {
  meta: {
    title: "Kurdish Tech · The digital future of the Kurdish language",
    description:
      "Kurdish Tech is an independent, non-profit, open-source organization building open dictionaries, datasets, tools and models for Kurdish: Kurmancî, Soranî and Zazakî.",
  },
  nav: { work: "Our work", mission: "Mission", join: "Get involved", contact: "Contact", accounts: "Our accounts", menu: "Menu", lang: "Language" },
  hero: {
    kicker: "Independent · Non-profit · Open source",
    title: "The digital future of the <em>Kurdish language</em>",
    lead:
      "Kurdish Tech builds open dictionaries, datasets, tools and models so that Kurdish takes its place in modern technology and artificial intelligence.",
    cta1: "Explore our work",
    cta2: "Try the Telegram bot",
  },
  dialects: { kmr: "Kurmancî", ckb: "Soranî", diq: "Zazakî" },
  stats: {
    kicker: "By the numbers",
    million: "M",
    words: "words in the Ferheng dictionary",
    docs: "clean documents in our open corpus",
    corpusWords: "Kurdish words for training AI",
    dialects: "dialects: Kurmancî, Soranî, Zazakî",
  },
  work: {
    kicker: "Our work",
    title: "Tools that work <em>today</em>",
    lead: "Everything we build is free and open: code on GitHub, data on Hugging Face.",
    tags: { live: "Live", data: "Open data", code: "Open source" },
  },
  projects: {
    ferheng: {
      name: "Ferheng",
      desc: "A Kurdish dictionary that works even offline: 456,639 words across three dialects, with Arabic meanings.",
      cta: "Open the dictionary",
      pos: "noun · Kurmancî",
    },
    bot: {
      name: "Ferheng Bot",
      desc: "Send a Kurdish word, get its meaning in Arabic. Send an Arabic word, get it in Kurdish. Your messages are never stored.",
      cta: "Open in Telegram",
    },
    corpus: {
      name: "KurdishCorpus-clean",
      desc: "A large corpus of cleaned Kurdish text: 2.7 million documents and 828 million words for training language models.",
      cta: "View on Hugging Face",
      caption: "Share of words by dialect",
    },
    tokenizers: {
      name: "Kurdish tokenizers",
      desc: "Four tokenizers trained on Kurdish, so AI reads a Kurdish word in fewer pieces.",
      cta: "View the models",
    },
    metrics: {
      name: "Kurdish NLP Metrics",
      desc: "Open, independent measurements of how well language technology really handles Kurdish, dialect by dialect.",
      cta: "See the results",
      stat: "tokenizers measured on the same text",
    },
    spell: {
      name: "Kurmancî spell checker",
      desc: "A browser extension for Chrome, Edge and Firefox that marks spelling mistakes as you type and suggests fixes.",
      cta: "Get the extension",
    },
    kurdle: {
      name: "Kurdle",
      desc: "A daily word game in three dialects. Every round ends with a real word and its meaning.",
      cta: "Play today’s word",
    },
    keyboard: {
      name: "Kurmancî keyboard",
      desc: "The Kurdish Latin keyboard layout for Windows, macOS and Linux, free and ready to install.",
      cta: "Install the layout",
    },
  },
  tokens: {
    kicker: "Why it matters",
    title: "Kurdish costs AI <em>more</em>",
    lead:
      "Large models break a Kurdish word into many pieces (tokens). More pieces mean higher cost and slower answers. Our tokenizers close that gap.",
    unit: "tokens per word",
    ours: "Kurdish Tech",
    fewer: "fewer",
    note:
      "Measured on held-out text, up to 300 documents per dialect. Fewer tokens alone do not guarantee a better model.",
    method: "Full method",
  },
  mission: {
    kicker: "Our mission",
    statement:
      "Every language deserves a place in technology. Kurdish is spoken by 30 to 40 million people, yet for AI it is still a <em>low-resource</em> language.",
    pillars: [
      { title: "Open data", body: "Corpora, dictionaries and evaluation sets under clear licenses, for everyone." },
      { title: "Everyday tools", body: "A dictionary, a bot, a spell checker and a keyboard: technology people use every day." },
      { title: "Honest measurement", body: "Open, reproducible numbers that show how well technology really understands Kurdish." },
      { title: "Voice", body: "Next: an open speech dataset from many speakers, recorded with their consent.", next: true },
    ],
  },
  roadmap: {
    title: "Our path",
    done: "Done",
    next: "Next",
    doneItems: ["Ferheng dictionary", "Telegram bot", "KurdishCorpus-clean", "Four tokenizers", "Kurdish NLP Metrics", "Spell checker", "Kurdle", "Keyboard layout"],
    nextItems: ["A community speech dataset", "Metrics for translation and speech recognition"],
  },
  values: {
    title: "What we stand for",
    items: ["Accuracy before quantity", "Open by default", "Respect for original sources", "Community first", "Built to last", "Transparency"],
  },
  join: {
    kicker: "Get involved",
    title: "Built by the <em>community</em>",
    lead: "Developer, linguist, translator or simply a native speaker: every contribution makes Kurdish stronger.",
    roles: ["Developers", "Linguists", "Translators", "Designers", "Testers", "Voice recordings"],
    github: "Contribute on GitHub",
    telegram: "Join the Telegram channel",
  },
  contributors: {
    meta: {
      title: "Contributors · Kurdish Tech",
      description: "The people who have contributed to Kurdish Tech, and how you can help build open tools and data for the Kurdish language.",
    },
    nav: "Contributors",
    cta: "Contribute",
    join: "Contribute with us",
    hero: {
      kicker: "Contributors",
      title: "Hands that build <em>with us</em>",
      lead: "Kurdish Tech is open work, and everyone who contributes leaves something the whole community can use. Here we thank the people who have helped, and show how you can join them.",
      primary: "Contribute",
      secondary: "Meet the contributors",
    },
    people: {
      kicker: "Thank you",
      title: "Who has <em>contributed</em>",
      lead: "Everyone listed here has contributed to our work and agreed to be named.",
      list: [
        {
          name: "Aram Rashid",
          initials: "AR",
          role: "Sorani data review",
          org: "Lecturer, University of Kirkuk",
          dialect: "Sorani",
          body: "Reviewed 150 Sorani sentence pairs over three rounds without seeing our answers. That let us check the quality of our grammar evaluation set, and his notes pointed us to pairs that need another look.",
          stats: [
            [150, "Sorani sentence pairs"],
            [3, "review rounds"],
          ],
          link: "grammarEval",
          linkLabel: "Grammar evaluation set on Hugging Face",
        },
      ],
      seat: { title: "Your name here", body: "Everyone who contributes is listed on this page, if they agree.", cta: "Get started" },
    },
    ways: {
      kicker: "How to contribute",
      title: "Pick what <em>suits you</em>",
      lead: "Most of these need no technical background. Knowing your dialect well is enough.",
      message: "Message us",
      items: {
        review: { title: "Data review", body: "Native speakers check sentences and words in their own dialect, the way Aram Rashid reviewed our Sorani data." },
        voice: { title: "Voice recording", body: "Read Kurdish sentences aloud on the open Common Voice platform. Its voices are what made the pronunciation button in Ferheng possible.", cta: "Record on Common Voice" },
        code: { title: "Code", body: "All our code is open on GitHub: fix a bug, improve a tool or suggest a new feature.", cta: "Open GitHub" },
        translate: { title: "Translation and proofreading", body: "Help us check dictionary meanings and translate our tools between Kurdish, Arabic and English." },
        design: { title: "Design", body: "Interfaces, icons and posts that make Kurdish tools better looking and easier to use." },
        test: { title: "Testing", body: "Try our tools and tell us what doesn't work. Every bug you report makes them better." },
      },
    },
    steps: {
      kicker: "Getting started",
      title: "Just <em>three steps</em>",
      items: [
        { title: "Message us", body: "Send us a message on Instagram: which dialect do you speak, and what would you like to help with?" },
        { title: "A small task", body: "We send you a short task that fits your time, such as reviewing 50 sentences." },
        { title: "Your name here", body: "With your consent, we add your name and role to this page." },
      ],
    },
    band: {
      title: "Let's build it <em>together</em>",
      body: "Every contribution, however small, makes Kurdish stronger in technology.",
      primary: "Message us on Instagram",
    },
  },
  contact: {
    kicker: "Contact",
    title: "Let’s talk",
    lead: "For partnerships, questions or ideas, write to us or find us here.",
    email: "Email",
    instagram: "Instagram",
    telegram: "Telegram channel",
    github: "GitHub",
    huggingface: "Hugging Face",
    bot: "Dictionary bot",
  },
  footer: {
    quote: "Language is the identity of a people.",
    tagline: "An independent, non-profit, open-source organization.",
    rights: "All our code and data are open.",
    top: "Back to top",
  },
  notFound: { title: "This page does not exist", body: "The link may be old, or the page has moved.", home: "Go to the home page" },
};
