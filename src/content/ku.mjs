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
      "Kurdish Tech ferheng, dane, amûr û modelên vekirî ava dike, da ku kurdî di teknolojiya nûjen û zîrekiya çêkirî de cihê xwe bigire.",
    cta1: "Karên me bibîne",
    cta2: "Bota Telegramê biceribîne",
  },
  dialects: { kmr: "Kurmancî", ckb: "Soranî", diq: "Zazakî" },
  stats: {
    kicker: "Bi hejmaran",
    million: "M",
    words: "peyv di Ferhenga me de",
    docs: "belgeyên paqij di korpusa me ya vekirî de",
    corpusWords: "peyvên kurdî ji bo perwerdekirina zîrekiya çêkirî",
    dialects: "zarava: Kurmancî, Soranî, Zazakî",
  },
  work: {
    kicker: "Karên me",
    title: "Amûrên ku <em>îro</em> dixebitin",
    lead: "Her tiştê ku em ava dikin belaş û vekirî ye: kod li ser GitHubê, dane li ser Hugging Face.",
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
      cta: "Li ser Hugging Face bibîne",
      caption: "Para peyvan li gorî zaravayan",
    },
    tokenizers: {
      name: "Tokenîzerên kurdî",
      desc: "Çar tokenîzer ku li ser kurdî hatine perwerdekirin, da ku zîrekiya çêkirî peyveke kurdî bi perçeyên kêmtir bixwîne.",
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
    title: "Kurdî ji bo zîrekiya çêkirî <em>bihatir</em> e",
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
      "Her ziman heqê cihekî di teknolojiyê de heye. Kurdî ji aliyê 30 heta 40 milyon kesan ve tê axaftin, lê ji bo zîrekiya çêkirî hê jî zimanekî <em>kêm-çavkanî</em> ye.",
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
    next: "Paşê",
    doneItems: ["Ferheng", "Bota Telegramê", "KurdishCorpus-clean", "Çar tokenîzer", "Kurdish NLP Metrics", "Rastnivîs", "Kurdle", "Klavyeya Kurmancî"],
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
  contributors: {
    meta: {
      title: "Hevkarên me · Kurdish Tech",
      description: "Kesên ku di karên Kurdish Tech de beşdar bûne, û tu çawa dikarî bi me re amûr û daneyên vekirî ji bo kurdî ava bikî.",
    },
    nav: "Hevkar",
    cta: "Beşdar bibe",
    join: "Bi me re beşdar bibe",
    hero: {
      kicker: "Hevkarên me",
      title: "Destên ku <em>bi me re</em> ava dikin",
      lead: "Kurdish Tech karekî vekirî ye. Her kesê ku beşdar dibe, şopeke ku her kes jê sûd werdigire li pey xwe dihêle. Li vir em spasiya hevkarên xwe dikin û nîşan didin ka tu çawa dikarî tevlî wan bibî.",
      primary: "Beşdar bibe",
      secondary: "Hevkaran nas bike",
    },
    people: {
      kicker: "Spas",
      title: "Kesên ku <em>beşdar bûn</em>",
      lead: "Em navên hevkarên xwe, bi razîbûna wan, li vir dinivîsin.",
      list: [
        {
          name: "Aram Reşîd",
          initials: "AR",
          role: "Vekolîna daneyên soranî",
          org: "Mamosteyê Zanîngeha Kerkûkê",
          dialect: "Soranî",
          body: "Wî 150 cotên hevokên soranî di sê geran de kontrol kirin, bêyî ku bersivên me bibîne. Bi vî awayî me kalîteya dataseta nirxandina rêzimanê piştrast kir, û têbiniyên wî hin cot nîşanî me dan ku divê ji nû ve bên kontrolkirin.",
          stats: [
            [150, "cotên hevokên soranî"],
            [3, "gerên vekolînê"],
          ],
          link: "grammarEval",
          linkLabel: "Dataseta nirxandina rêzimanê li Hugging Face",
        },
      ],
      seat: { title: "Cihê te li vir e", body: "Em navê her hevkarî li vê rûpelê dinivîsin, eger ew razî be.", cta: "Dest pê bike" },
    },
    ways: {
      kicker: "Çawa beşdar bibî",
      title: "Ya ku <em>li te tê</em> hilbijêre",
      lead: "Ji bo piraniya van karan zanîna teknîkî ne hewce ye. Bes e ku tu zaravayê xwe baş zanibî.",
      message: "Ji me re binivîse",
      items: {
        review: { title: "Vekolîna daneyan", body: "Axêverên zikmakî hevok û peyvan bi zaravayê xwe kontrol dikin, wekî ku Aram Reşîd daneyên me yên soranî kontrol kirin." },
        voice: { title: "Tomarkirina deng", body: "Li ser platforma vekirî ya Common Voice hevokên kurdî bi dengê xwe bixwîne. Dengê peyvan ê di Ferhengê de bi saya dengên vê platformê çêbû.", cta: "Li Common Voice tomar bike" },
        code: { title: "Bernamesazî", body: "Hemû kodên me li GitHubê vekirî ne: xeletiyekê rast bike, amûrekê baştir bike an taybetmendiyeke nû pêşniyar bike.", cta: "GitHubê veke" },
        translate: { title: "Werger û sererastkirin", body: "Alîkariya me bike ku wateyên ferhengê kontrol bikin û amûrên me di navbera kurdî, erebî û îngilîzî de wergerînin." },
        design: { title: "Sêwirandin", body: "Navrû, îkon û weşanên ku amûrên kurdî xweşiktir û hêsantir dikin." },
        test: { title: "Ceribandin", body: "Amûrên me biceribîne û ji me re bibêje çi baş naxebite. Her xeletiya ku tu ragihînî wan baştir dike." },
      },
    },
    steps: {
      kicker: "Destpêk",
      title: "Tenê <em>sê gav</em>",
      items: [
        { title: "Ji me re binivîse", body: "Li Instagramê ji me re peyamekê bişîne: zaravayê te çi ye, û tu dixwazî bi çi alîkariyê bikî?" },
        { title: "Karekî biçûk", body: "Em karekî kurt ê ku li gorî wextê te be ji te re dişînin, wekî kontrolkirina 50 hevokan." },
        { title: "Navê te li vir", body: "Eger tu razî bî, em navê te û karê te li vê rûpelê zêde dikin." },
      ],
    },
    band: {
      title: "Werin em <em>bi hev re</em> ava bikin",
      body: "Her beşdarî, çiqas biçûk be jî, kurdî di cîhana teknolojiyê de bihêztir dike.",
      primary: "Li Instagramê ji me re binivîse",
    },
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
