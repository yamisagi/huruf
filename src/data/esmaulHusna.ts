import type { Language } from "@/src/lib/i18n";

export interface EsmaEntry {
  arabic: string;
  name: string;
  ebced: number;
  meaning: string;
}

interface EsmaDataEntry {
  arabic: string;
  name: string;
  ebced: number;
  meaning: Record<Language, string>;
}

/**
 * Selected Esmaul Husna entries with classical Kebir Ebced values
 * (calculated without the "El-" prefix, following standard Ebced tradition).
 */
const ESMAUL_HUSNA_DATA: readonly EsmaDataEntry[] = [
  {
    arabic: "هو",
    name: "Hû",
    ebced: 11,
    meaning: {
      tr: "Mutlak zatı işaret eden ilahî isim",
      en: "The Divine Name pointing to the Absolute Essence",
    },
  },
  {
    arabic: "احد",
    name: "Ehad",
    ebced: 13,
    meaning: {
      tr: "Tek, eşsiz ve bölünmez olan",
      en: "The One, Unique and Indivisible",
    },
  },
  {
    arabic: "حي",
    name: "Hayy",
    ebced: 18,
    meaning: {
      tr: "Ezeli ve ebedi hayat sahibi",
      en: "The Ever-Living, source of eternal life",
    },
  },
  {
    arabic: "ودود",
    name: "Vedûd",
    ebced: 20,
    meaning: {
      tr: "Çok seven ve sevilmeye en layık olan",
      en: "The Most Loving, most worthy of love",
    },
  },
  {
    arabic: "هادي",
    name: "Hâdî",
    ebced: 20,
    meaning: {
      tr: "Hidayet veren, doğru yolu gösteren",
      en: "The Guide to the straight path",
    },
  },
  {
    arabic: "حليم",
    name: "Halîm",
    ebced: 88,
    meaning: {
      tr: "Yumuşak huylu, acele etmeyen",
      en: "The Forbearing, gentle and unhurried",
    },
  },
  {
    arabic: "حكيم",
    name: "Hakîm",
    ebced: 78,
    meaning: {
      tr: "Her işi hikmetle yerli yerince yapan",
      en: "The All-Wise, placing all things in due order",
    },
  },
  {
    arabic: "الله",
    name: "Allah",
    ebced: 66,
    meaning: {
      tr: "Bütün kemal sıfatları toplayan zat ismi",
      en: "The Proper Name encompassing all attributes of perfection",
    },
  },
  {
    arabic: "وكيل",
    name: "Vekîl",
    ebced: 66,
    meaning: {
      tr: "Kendisine güvenilip dayanılan",
      en: "The Disposer of Affairs, entirely trustworthy",
    },
  },
  {
    arabic: "ولي",
    name: "Velî",
    ebced: 46,
    meaning: {
      tr: "Dost, yardımcı ve koruyucu",
      en: "The Protecting Friend and Patron",
    },
  },
  {
    arabic: "مجيد",
    name: "Mecîd",
    ebced: 57,
    meaning: {
      tr: "Şanı yüce ve keremi bol olan",
      en: "The Glorious, abounding in majesty and generosity",
    },
  },
  {
    arabic: "حميد",
    name: "Hamîd",
    ebced: 62,
    meaning: {
      tr: "Her türlü övgüye layık olan",
      en: "The Praiseworthy, deserving of all praise",
    },
  },
  {
    arabic: "عدل",
    name: "Adl",
    ebced: 104,
    meaning: {
      tr: "Mutlak adalet sahibi",
      en: "The Utterly Just, embodiment of absolute justice",
    },
  },
  {
    arabic: "حق",
    name: "Hakk",
    ebced: 108,
    meaning: {
      tr: "Varlığı gerçek ve değişmez olan",
      en: "The Ultimate Truth, whose reality never alters",
    },
  },
  {
    arabic: "قوي",
    name: "Kavî",
    ebced: 116,
    meaning: {
      tr: "Gücü sınırsız olan",
      en: "The All-Strong, of limitless might",
    },
  },
  {
    arabic: "لطيف",
    name: "Latîf",
    ebced: 129,
    meaning: {
      tr: "Lütfu ince, gizli hikmetlere vakıf",
      en: "The Subtle and Kind, aware of hidden wisdoms",
    },
  },
  {
    arabic: "سلام",
    name: "Selâm",
    ebced: 131,
    meaning: {
      tr: "Esenlik ve barış kaynağı",
      en: "The Source of Peace and wholeness",
    },
  },
  {
    arabic: "صمد",
    name: "Samed",
    ebced: 134,
    meaning: {
      tr: "Her şeyin kendisine muhtaç olduğu",
      en: "The Eternal Refuge upon whom all depend",
    },
  },
  {
    arabic: "مؤمن",
    name: "Mü’min",
    ebced: 136,
    meaning: {
      tr: "Güven veren, korkulardan emin kılan",
      en: "The Granter of Security and reassurance",
    },
  },
  {
    arabic: "عليم",
    name: "Alîm",
    ebced: 150,
    meaning: {
      tr: "Her şeyi hakkıyla bilen",
      en: "The All-Knowing, knowing all things thoroughly",
    },
  },
  {
    arabic: "جليل",
    name: "Celîl",
    ebced: 73,
    meaning: {
      tr: "Azamet ve yücelik sahibi",
      en: "The Majestic, transcendent in grandeur",
    },
  },
  {
    arabic: "عزيز",
    name: "Azîz",
    ebced: 94,
    meaning: {
      tr: "İzzet sahibi, mağlup edilemeyen",
      en: "The Almighty, invincible in honor",
    },
  },
  {
    arabic: "جبار",
    name: "Cebbâr",
    ebced: 206,
    meaning: {
      tr: "Kırıkları onaran, iradesini yürüten",
      en: "The Compeller and Mender of the broken",
    },
  },
  {
    arabic: "كبير",
    name: "Kebîr",
    ebced: 232,
    meaning: {
      tr: "Büyüklüğü kavranamayan",
      en: "The Most Great, beyond comprehension",
    },
  },
  {
    arabic: "نور",
    name: "Nûr",
    ebced: 256,
    meaning: {
      tr: "Aydınlatan, nur kaynağı",
      en: "The Light, illuminator of the heavens and earth",
    },
  },
  {
    arabic: "رحيم",
    name: "Rahîm",
    ebced: 258,
    meaning: {
      tr: "Merhameti ve şefkati kuşatan",
      en: "The Especially Merciful, encompassing in compassion",
    },
  },
  {
    arabic: "كريم",
    name: "Kerîm",
    ebced: 270,
    meaning: {
      tr: "Cömertliği ve ikramı sonsuz olan",
      en: "The Most Generous, boundless in bounty",
    },
  },
  {
    arabic: "رحمن",
    name: "Rahmân",
    ebced: 298,
    meaning: {
      tr: "Bütün mahlukata merhamet eden",
      en: "The Most Compassionate toward all creation",
    },
  },
  {
    arabic: "رزاق",
    name: "Rezzâk",
    ebced: 308,
    meaning: {
      tr: "Maddi ve manevi rızık veren",
      en: "The Provider of material and spiritual sustenance",
    },
  },
  {
    arabic: "شهيد",
    name: "Şehîd",
    ebced: 319,
    meaning: {
      tr: "Her şeye şahit ve hazır olan",
      en: "The All-Witnessing, ever present",
    },
  },
  {
    arabic: "رقيب",
    name: "Rakîb",
    ebced: 312,
    meaning: {
      tr: "Her an gözeten ve koruyan",
      en: "The Watchful, ever observant and protective",
    },
  },
  {
    arabic: "حسيب",
    name: "Hasîb",
    ebced: 80,
    meaning: {
      tr: "Her şeye kâfi gelen",
      en: "The Reckoner, sufficient for all",
    },
  },
  {
    arabic: "بصير",
    name: "Basîr",
    ebced: 302,
    meaning: {
      tr: "Her şeyi en ince ayrıntısıyla gören",
      en: "The All-Seeing, perceiving every detail",
    },
  },
  {
    arabic: "خبير",
    name: "Habîr",
    ebced: 812,
    meaning: {
      tr: "Gizli ve açık her şeyden haberdar",
      en: "The All-Aware of all hidden and manifest realities",
    },
  },
  {
    arabic: "فتاح",
    name: "Fettâh",
    ebced: 489,
    meaning: {
      tr: "Kapalı kapıları ve hayırları açan",
      en: "The Opener of closed doors and blessings",
    },
  },
  {
    arabic: "متين",
    name: "Metîn",
    ebced: 500,
    meaning: {
      tr: "Sarsılmaz güç ve dayanıklılık sahibi",
      en: "The Firm, possessor of unshakeable strength",
    },
  },
  {
    arabic: "شكور",
    name: "Şekûr",
    ebced: 526,
    meaning: {
      tr: "Az iyiliğe çok karşılık veren",
      en: "The Most Appreciative, rewarding little with much",
    },
  },
  {
    arabic: "قادر",
    name: "Kâdir",
    ebced: 305,
    meaning: {
      tr: "Her şeye gücü yeten",
      en: "The All-Capable, able to do all things",
    },
  },
  {
    arabic: "مقتدر",
    name: "Muktedir",
    ebced: 744,
    meaning: {
      tr: "Kudret sahibi, dilediğini yapan",
      en: "The All-Determiner, sovereign in power",
    },
  },
  {
    arabic: "غفور",
    name: "Gafûr",
    ebced: 1286,
    meaning: {
      tr: "Bağışlaması çok olan",
      en: "The All-Forgiving, abundant in pardon",
    },
  },
  {
    arabic: "غني",
    name: "Ganî",
    ebced: 1060,
    meaning: {
      tr: "Gerçek zenginlik sahibi, müstağni",
      en: "The Self-Sufficient, free of all need",
    },
  },
  {
    arabic: "مغني",
    name: "Mugnî",
    ebced: 1100,
    meaning: {
      tr: "Zenginlik ve yetkinlik veren",
      en: "The Enricher, bestower of sufficiency",
    },
  },
  {
    arabic: "صبور",
    name: "Sabûr",
    ebced: 298,
    meaning: {
      tr: "Çok sabırlı, acele hüküm vermeyen",
      en: "The Patient, never hasty in judgment",
    },
  },
  {
    arabic: "شافي",
    name: "Şâfî",
    ebced: 391,
    meaning: {
      tr: "Şifa ve afiyet veren",
      en: "The Healer, granter of well-being",
    },
  },
];

export function getEsmaulHusna(lang: Language = "tr"): EsmaEntry[] {
  return ESMAUL_HUSNA_DATA.map((entry) => ({
    arabic: entry.arabic,
    name: entry.name,
    ebced: entry.ebced,
    meaning: entry.meaning[lang],
  }));
}

export const ESMAUL_HUSNA: readonly EsmaEntry[] = getEsmaulHusna("tr");
