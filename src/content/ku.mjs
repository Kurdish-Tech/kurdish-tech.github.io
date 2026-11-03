export default {
  meta: {
    title: "Kurdish Tech · Pêşeroja dîjîtal a zimanê kurdî",
    description:
      "Kurdish Tech rêxistineke serbixwe, ne-qezenckar û bi çavkaniya vekirî ye. Em ferheng, dane, amûr û modelên vekirî ji bo kurdî ava dikin: Kurmancî, Soranî û Zazakî.",
  },
  nav: { work: "Karên me", mission: "Armanc", join: "Beşdar bibe", contact: "Têkilî", accounts: "Hesabên me", menu: "Menû", lang: "Ziman" },
  hero: {
    kicker: "Serbixwe · Ne-qezenckar · Çavkaniya vekirî",
    title: "Pêşeroja dîjîtal a <em>zimanê kurdî</em>",
    lead:
      "Kurdish Tech ferheng, dane, amûr û modelên vekirî ava dike, da ku kurdî di teknolojiya nûjen û zekaya çêkirî de cihê xwe bigire.",
    cta1: "Karên me bibîne",
    cta2: "Bota Telegramê biceribîne",
  },
  dialects: { kmr: "Kurmancî", ckb: "Soranî", diq: "Zazakî" },
  stats: {
    kicker: "Bi hejmaran",
    million: "M",
    words: "peyv di Ferhenga me de",
    docs: "belgeyên paqij di korpusa me ya vekirî de",
    corpusWords: "peyvên kurdî ji bo perwerdekirina zekaya çêkirî",
    dialects: "zarava: Kurmancî, Soranî, Zazakî",
  },
  work: {
    kicker: "Karên me",
    title: "Amûrên ku <em>îro</em> dixebitin",
    lead: "Her tiştê ku em ava dikin belaş û vekirî ye: kod li ser GitHubê, dane li ser Hugging Faceê.",
    tags: { live: "Çalak", data: "Daneyên vekirî", code: "Çavkaniya vekirî" },
  },
  projects: {
    ferheng: {
      name: "Ferheng",
      desc: "Ferhengeke kurdî ku bê înternetê jî dixebite: 456,639 peyv di sê zaravayan de, bi wateyên erebî.",
      cta: "Ferhengê veke",
      pos: "navdêr · Kurmancî",
    },
    bot: {
      name: "Bota Ferhengê",
      desc: "Peyveke kurdî bişîne, wateya wê bi erebî bistîne. Peyveke erebî bişîne, wê bi kurdî bistîne. Peyamên te nayên tomarkirin.",
      cta: "Di Telegramê de veke",
    },
    corpus: {
      name: "KurdishCorpus-clean",
      desc: "Korpuseke mezin a nivîsên kurdî yên paqijkirî: 2.7 milyon belge û 828 milyon peyv, ji bo perwerdekirina modelên zimanî.",
      cta: "Li ser Hugging Faceê bibîne",
      caption: "Para peyvan li gorî zaravayan",
    },
    tokenizers: {
      name: "Tokenîzerên kurdî",
      desc: "Çar tokenîzer ku li ser kurdî hatine perwerdekirin, da ku zekaya çêkirî peyveke kurdî bi perçeyên kêmtir bixwîne.",
      cta: "Modelan bibîne",
    },
    metrics: {
      name: "Kurdish NLP Metrics",
      desc: "Pîvanên vekirî û serbixwe ka teknolojiya zimanî bi rastî kurdî çiqas baş fêm dike, zarava bi zarava.",
      cta: "Encaman bibîne",
      stat: "tokenîzer li ser heman nivîsê hatine pîvandin",
    },
    spell: {
      name: "Rastnivîsa Kurmancî",
      desc: "Pêveka gerokê ji bo Chrome, Edge û Firefox ku di dema nivîsandinê de xeletiyên rastnivîsê nîşan dide û rastkirinê pêşniyar dike.",
      cta: "Pêvekê bistîne",
    },
    kurdle: {
      name: "Kurdle",
      desc: "Lîstikeke peyvan a rojane bi sê zaravayan. Her ger bi peyveke rastîn û wateya wê diqede.",
      cta: "Peyva îro bilîze",
    },
    keyboard: {
      name: "Klavyeya Kurmancî",
      desc: "Nexşeya klavyeya kurdî ya latînî ji bo Windows, macOS û Linux, belaş û amade ji bo sazkirinê.",
      cta: "Nexşeyê saz bike",
    },
  },
  tokens: {
    kicker: "Çima girîng e",
    title: "Kurdî ji bo zekaya çêkirî <em>bihatir</em> e",
    lead:
      "Modelên mezin peyveke kurdî dikin gelek perçe (token). Her perçeyek zêde lêçûnê bilind dike û bersivê hêdî dike. Tokenîzerên me vê valahiyê teng dikin.",
    unit: "perçe ji bo her peyvê",
    ours: "Kurdish Tech",
    fewer: "kêmtir",
    note:
      "Li ser nivîseke veqetandî hatiye pîvandin, heta 300 belge ji bo her zaravayekî. Kêmbûna perçeyan bi tenê kalîteya modelê garantî nake.",
    method: "Rêbaza tevahî",
  },
  mission: {
    kicker: "Armanca me",
    statement:
      "Her ziman heqê cihekî di teknolojiyê de heye. Kurdî ji aliyê 30 heta 40 milyon kesan ve tê axaftin, lê ji bo zekaya çêkirî hê jî zimanekî <em>kêm-çavkanî</em> ye.",
    pillars: [
      { title: "Daneyên vekirî", body: "Korpus, ferheng û setên nirxandinê bi lîsansên zelal, ji bo her kesî." },
      { title: "Amûrên rojane", body: "Ferheng, bot, rastnivîs û klavye: teknolojiya ku mirov her roj bi kar tînin." },
      { title: "Pîvandina rast", body: "Hejmarên vekirî yên ku her kes dikare dubare bike, da ku diyar bibe teknolojî bi rastî kurdî çiqas fêm dike." },
      { title: "Deng", body: "Paşê: daneyeke dengî ya vekirî ji gelek axêveran, bi razîbûna wan hatiye tomarkirin.", next: true },
    ],
  },
  roadmap: {
    title: "Rêya me",
    done: "Qediya",
    now: "Niha",
    next: "Paşê",
    doneItems: ["Ferheng", "Bota Telegramê", "KurdishCorpus-clean", "Çar tokenîzer", "Kurdish NLP Metrics", "Rastnivîs", "Kurdle", "Klavyeya Kurmancî"],
    nowItems: ["kurdishtech.org û subdomainên projeyan", "Rastnivîs li firoşgehên gerokan", "Daneyên zêdetir ji bo Zazakî"],
    nextItems: ["Daneyeke dengî ya civakî", "Pîvandina werger û naskirina deng"],
  },
  values: {
    title: "Nirxên me",
    items: ["Rastî berî hejmarê", "Bi xwerû vekirî", "Rêzgirtin ji çavkaniyan re", "Pêşî civak", "Ji bo demeke dirêj", "Zelalî"],
  },
  join: {
    kicker: "Beşdar bibe",
    title: "Bi destê <em>civakê</em> tê avakirin",
    lead: "Pêşdebir, zimanzan, wergêr an jî tenê axêverekî zikmakî bî: her beşdariyek kurdî xurtir dike.",
    roles: ["Pêşdebir", "Zimanzan", "Wergêr", "Sêwiraner", "Ceribîner", "Tomarkirina deng"],
    github: "Li GitHubê beşdar bibe",
    telegram: "Tevlî kanala Telegramê bibe",
  },
  contact: {
    kicker: "Têkilî",
    title: "Em li vir in",
    lead: "Ji bo hevkarî, pirs an ramanan ji me re binivîse an li van deran me bibîne.",
    email: "E-name",
    instagram: "Instagram",
    telegram: "Kanala Telegramê",
    github: "GitHub",
    huggingface: "Hugging Face",
    bot: "Bota ferhengê",
  },
  footer: {
    quote: null,
    tagline: "Rêxistineke serbixwe, ne-qezenckar û bi çavkaniya vekirî.",
    rights: "Hemû kod û daneyên me vekirî ne.",
    top: "Vegere jor",
  },
  notFound: { title: "Ev rûpel tune ye", body: "Dibe ku girêdan kevn be an rûpel hatibe guhastin.", home: "Here rûpela sereke" },
};
