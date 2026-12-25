export default {
  meta: {
    title: "Kurdish Tech · The digital future of the Kurdish language",
    description: "Kurdish Tech is an independent, non-profit, open-source organization building open dictionaries, datasets, tools and models for Kurdish: Kurmancî, Soranî and Zazakî.",
  },
  nav: {
    work: "Our work",
    people: "Contributors",
    contact: "Contact",
    menu: "Menu",
    lang: "Language",
  },
  hero: {
    title: "The digital future of the Kurdish language",
    lead: "Kurdish Tech builds open dictionaries, datasets, tools and models so that Kurdish takes its place in modern technology and artificial intelligence.",
  },
  dialects: {
    kmr: "Kurmancî",
    ckb: "Soranî",
    diq: "Zazakî",
  },
  search: {
    placeholder: "Search for a word",
    clear: "Clear",
    listen: "Listen",
    missing: "Look it up in Ferheng",
    meaning: "Arabic",
  },
  work: {
    title: "Tools that work today",
    lead: "Everything we build is free and open: code on GitHub, data on Hugging Face.",
    next: "Next",
    nextItems: ["A community speech dataset", "Metrics for translation and speech recognition"],
  },
  projects: {
    ferheng: {
      name: "Ferheng",
      desc: "A Kurdish dictionary that works even offline: 456,639 words across three dialects, with Arabic meanings.",
      cta: "Open the dictionary",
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
  alt: {
    bot: "The Ferheng Bot page on Telegram",
    corpus: "KurdishCorpus-clean data on Hugging Face",
    tokenizers: "A Kurdish tokenizer page on Hugging Face",
    metrics: "The Kurdish NLP Metrics results table",
    ferheng: "The word azadî in Ferheng",
    spell: "The spell checker correcting a mistake",
    keyboard: "The Kurmancî keyboard layout",
    kurdle: "The Kurdle game",
  },
  corpusCaption: "Share of words by dialect",
  tokens: {
    title: "Kurdish costs AI more",
    lead: "Large models break a Kurdish word into many pieces (tokens). More pieces mean higher cost and slower answers. Our tokenizers close that gap.",
    unit: "tokens per word",
    ours: "Kurdish Tech",
    note: "Measured on held-out text, up to 300 documents per dialect. Fewer tokens alone do not guarantee a better model.",
    method: "Full method",
  },
  mission: {
    title: "Our mission",
    statement: "Every language deserves a place in technology. Kurdish is spoken by 30 to 40 million people, yet for AI it is still a low-resource language.",
  },
  contributors: {
    meta: {
      title: "Contributors · Kurdish Tech",
      description: "The people who have contributed to Kurdish Tech, and how you can help build open tools and data for the Kurdish language.",
    },
    short: "Contributors",
    title: "Hands that build with us",
    lead: "Kurdish Tech is open work, and everyone who contributes leaves something the whole community can use. Here we thank the people who have helped, and show how you can join them.",
    cta: "Contribute",
    all: "Meet the contributors",
    join: "Contribute with us",
    people: {
      title: "Who has contributed",
      lead: "Everyone listed here has contributed to our work and agreed to be named.",
      list: [
        {
          name: "Aram Rashid",
          role: "Sorani data review",
          org: "Lecturer, University of Kirkuk",
          body: "Reviewed 150 Sorani sentence pairs over three rounds without seeing our answers. That let us check the quality of our grammar evaluation set, and his notes pointed us to pairs that need another look.",
          link: "grammarEval",
          linkLabel: "Grammar evaluation set on Hugging Face",
        },
      ],
    },
    ways: {
      title: "How to contribute",
      lead: "Most of these need no technical background. Knowing your dialect well is enough.",
      message: "Message us",
      items: {
        review: {
          title: "Data review",
          body: "Native speakers check sentences and words in their own dialect, the way Aram Rashid reviewed our Sorani data.",
        },
        voice: {
          title: "Voice recording",
          body: "Read Kurdish sentences aloud on the open Common Voice platform. Its voices are what made the pronunciation button in Ferheng possible.",
          cta: "Record on Common Voice",
        },
        code: {
          title: "Code",
          body: "All our code is open on GitHub: fix a bug, improve a tool or suggest a new feature.",
          cta: "Open GitHub",
        },
        translate: {
          title: "Translation and proofreading",
          body: "Help us check dictionary meanings and translate our tools between Kurdish, Arabic and English.",
        },
        design: {
          title: "Design",
          body: "Interfaces, icons and posts that make Kurdish tools better looking and easier to use.",
        },
        test: {
          title: "Testing",
          body: "Try our tools and tell us what doesn't work. Every bug you report makes them better.",
        },
      },
    },
    start: {
      title: "Getting started",
      body: "Send us a message on Instagram: which dialect do you speak, and what would you like to help with? We send you a short task that fits your time, such as reviewing 50 sentences.",
      cta: "Message us on Instagram",
    },
  },
  contact: {
    title: "Contact",
    instagram: "Instagram",
    telegram: "Telegram channel",
    github: "GitHub",
    huggingface: "Hugging Face",
  },
  footer: {
    tagline: "An independent, non-profit, open-source organization.",
    rights: "All our code and data are open.",
  },
  notFound: {
    title: "This page does not exist",
    body: "The link may be old, or the page has moved.",
    home: "Go to the home page",
  },
};
