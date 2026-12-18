import type { ElementType } from "@/src/data/ebcedAlphabet";
import { analyzePerson } from "@/src/lib/ebcedEngine";
import type { Language } from "@/src/lib/i18n";
import { normalizeTurkishKey } from "@/src/lib/ottomanTransliteration";

export type InspirationCategory = "classic" | "double" | "literary";
export type InspirationGender = "all" | "male" | "female";

export interface CuratedNameInspiration {
  name: string;
  category: InspirationCategory;
  gender: InspirationGender;
  meaning: Record<Language, string>;
}

export interface EnrichedNameInspiration extends CuratedNameInspiration {
  arabic: string;
  ebcedTotal: number;
  dominantElement: ElementType;
}

export interface BalancingSecondNameSuggestion {
  firstName: string;
  secondName: string;
  combinedName: string;
  targetElement: ElementType;
  secondMeaning: string;
  combinedTotal: number;
  secondArabic: string;
  secondTotal: number;
}

export const STARTER_FIRST_NAMES_BY_LANG: Record<Language, readonly string[]> = {
  tr: [
    "Ahmet",
    "Zeynep",
    "Yusuf",
    "Meryem",
    "Ömer",
    "Elif",
    "Selim",
    "Defne",
  ],
  en: [
    "Maya",
    "Liam",
    "Clara",
    "Noah",
    "Sophia",
    "Oliver",
    "Elena",
    "Adam",
  ],
};

export const STARTER_FIRST_NAMES: readonly string[] = STARTER_FIRST_NAMES_BY_LANG.tr;

export const NAME_INSPIRATIONS: readonly CuratedNameInspiration[] = [
  // Double-name pairings
  {
    name: "Ahmet Emre",
    category: "double",
    gender: "male",
    meaning: {
      tr: "Çok övülen, gönülden seven vefalı dost",
      en: "Much-praised, heartfelt and loyal companion",
    },
  },
  {
    name: "Zeynep Elif",
    category: "double",
    gender: "female",
    meaning: {
      tr: "Zarafet ziyneti ve doğruluk timsali incelik",
      en: "Ornament of grace and uprightness of character",
    },
  },
  {
    name: "Ömer Faruk",
    category: "double",
    gender: "male",
    meaning: {
      tr: "Hakkı bâtıldan ayıran adalet ve dirayet",
      en: "Discerning truth from falsehood with justice and insight",
    },
  },
  {
    name: "Hatice Kübra",
    category: "double",
    gender: "female",
    meaning: {
      tr: "Yüce gönüllü, vakur ve hayırda öncü hanımefendi",
      en: "Noble-hearted, dignified, and pioneering in goodness",
    },
  },
  {
    name: "Yusuf Kerem",
    category: "double",
    gender: "male",
    meaning: {
      tr: "İffet, güzellik ve cömertlik ahlâkı",
      en: "Emblem of inner beauty, integrity, and generosity",
    },
  },
  {
    name: "Meryem Asya",
    category: "double",
    gender: "female",
    meaning: {
      tr: "Adanmışlık, şefkat ve gönle teselli veren sükûnet",
      en: "Devoted grace, compassion, and serene solace",
    },
  },

  // Literary & historical inspirations
  {
    name: "Yunus Emre",
    category: "literary",
    gender: "male",
    meaning: {
      tr: "Anadolu irfanının sevgi ve tevazua adanmış sesi",
      en: "Voice of Anatolian wisdom, love, and humility",
    },
  },
  {
    name: "Mehmet Akif",
    category: "literary",
    gender: "male",
    meaning: {
      tr: "Azim, vefa ve hakikat yolunda sebat eden",
      en: "Steadfast devotion, integrity, and moral resolve",
    },
  },
  {
    name: "Selim",
    category: "literary",
    gender: "male",
    meaning: {
      tr: "Kalbi selim, kusursuz, barışçıl ve halim tabiat",
      en: "Sound of heart, peaceful, gentle, and upright",
    },
  },
  {
    name: "Kerem",
    category: "literary",
    gender: "male",
    meaning: {
      tr: "Asalet, bağışlayıcılık ve gönül zenginliği",
      en: "Nobility, generosity of spirit, and magnanimity",
    },
  },
  {
    name: "Hira",
    category: "literary",
    gender: "female",
    meaning: {
      tr: "Tefekkür, hikmet ve ilhamın doğduğu nurlu dağ",
      en: "Mountain of contemplation, wisdom, and inspiration",
    },
  },
  {
    name: "Taha",
    category: "literary",
    gender: "male",
    meaning: {
      tr: "Kur'ânî harf-i mukattaa; incelik ve hidâyet remzi",
      en: "Qur'anic opening letters symbolizing grace and guidance",
    },
  },
  {
    name: "Zeyd",
    category: "literary",
    gender: "male",
    meaning: {
      tr: "Bereket, artış ve hayırda öncülük eden",
      en: "Abundance, growth, and pioneering in virtue",
    },
  },
  {
    name: "Nuh",
    category: "literary",
    gender: "male",
    meaning: {
      tr: "Sabır, sükûnet ve yeni başlangıçların timsali",
      en: "Steadfast patience, tranquility, and renewal",
    },
  },

  // Classic single names (covering all four elements evenly)
  {
    name: "Elif",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "İnce, zarif ve dosdoğru; ülfet ve muhabbet ehli",
      en: "Slender, graceful, and upright; companionable spirit",
    },
  },
  {
    name: "Emre",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Âşık, gönül dostu ve samimi kardeş",
      en: "Heartfelt friend, poet-minstrel, and loyal companion",
    },
  },
  {
    name: "Furkan",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Hak ile bâtılı ayıran hikmet ölçüsü",
      en: "Criterion discerning truth from falsehood",
    },
  },
  {
    name: "Defne",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Daimî tazelik, onur ve zarafet simgesi",
      en: "Evergreen laurel symbolizing honor and vitality",
    },
  },
  {
    name: "Eymen",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Bereketli, hayırlı ve güven veren tabiat",
      en: "Blessed, auspicious, and inspiring trust",
    },
  },
  {
    name: "Sena",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Güzel övgü, şükür ve yüce manâ",
      en: "Gracious praise, gratitude, and lofty meaning",
    },
  },
  {
    name: "Nisan",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Bahar yağmuru, tazelik ve bereket mevsimi",
      en: "Spring rain bringing freshness and renewal",
    },
  },
  {
    name: "Lina",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Yumuşaklık, nezaket ve taze fidan zarafeti",
      en: "Gentleness, courtesy, and tender grace",
    },
  },
  {
    name: "Zeynep",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Güzel kokulu, değerli ve zarif ziynet",
      en: "Fragrant, precious, and graceful adornment",
    },
  },
  {
    name: "Yusuf",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Güzellik, sabır ve yüksek ahlâk nişanesi",
      en: "Renowned for beauty, patience, and noble character",
    },
  },
  {
    name: "Aziz",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "İzzetli, saygın, gönlü yüce ve kıymetli",
      en: "Honorable, noble-hearted, and deeply esteemed",
    },
  },
  {
    name: "Gizem",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Derinlik, ince sezgi ve keşfedilen hikmet",
      en: "Depth, subtle intuition, and quiet wisdom",
    },
  },
  {
    name: "Serkan",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Soylu önder, köklü ve vakur duruş",
      en: "Noble leader with a rooted, dignified bearing",
    },
  },
  {
    name: "Zekeriya",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Çokça zikreden, dua ve vefa timsali",
      en: "Steadfast in remembrance, prayer, and fidelity",
    },
  },
  {
    name: "Halil",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Sadık dost, gönülden bağlanan samimi arkadaş",
      en: "Faithful, intimate friend of sincere heart",
    },
  },
  {
    name: "Derya",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Engin gönüllü, cömert ve derinlikli tabiat",
      en: "Vast-hearted, generous, and deep in spirit",
    },
  },
  // Expanded single-name pool for rich, gender-matched balancing
  {
    name: "Ali",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Yüce, ulu ve yüksek ahlâk sahibi",
      en: "Exalted, noble, and lofty in character",
    },
  },
  {
    name: "Ömer",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Adalet, dirilik ve bereketli ömür",
      en: "Justice, vitality, and flourishing life",
    },
  },
  {
    name: "Ahmet",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Çok övülen, hamd ve güzel ahlâk timsali",
      en: "Most praiseworthy and admirable in conduct",
    },
  },
  {
    name: "Mustafa",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Seçkin, arınmış ve güzide kimse",
      en: "The chosen, pure, and distinguished one",
    },
  },
  {
    name: "İbrahim",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Şefkatli baba, cömertlik ve teslimiyet",
      en: "Compassionate patriarch of generosity and faith",
    },
  },
  {
    name: "Hasan",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Güzellik, iyilik ve zarif ahlâk",
      en: "Beauty, goodness, and gracious character",
    },
  },
  {
    name: "Hüseyin",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Gönül inceliği, vakar ve yiğitlik",
      en: "Gentle beauty, dignity, and steadfast courage",
    },
  },
  {
    name: "Hamza",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Aslan gibi cesur, metanetli ve kararlı",
      en: "Lion-hearted, steadfast, and courageous",
    },
  },
  {
    name: "Bilal",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Gönülleri ferahlatan berrak seda ve vefa",
      en: "Refreshing voice, clarity, and devotion",
    },
  },
  {
    name: "Salih",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Doğru, hayırlı ve barışçıl tabiat",
      en: "Righteous, wholesome, and peacemaking",
    },
  },
  {
    name: "Tarık",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Geceyi aydınlatan sabah yıldızı",
      en: "Bright morning star piercing the night",
    },
  },
  {
    name: "Sinan",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Keskin zekâ, ustalık ve kalıcı eser",
      en: "Sharp intellect, mastery, and enduring craft",
    },
  },
  {
    name: "Kemal",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Olgunluk, yetkinlik ve dengeli duruş",
      en: "Maturity, excellence, and poised balance",
    },
  },
  {
    name: "Fatih",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Yeni ufuklar açan, öncü ve kararlı",
      en: "Opener of new horizons, pioneering and resolute",
    },
  },
  {
    name: "Ayşe",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Huzurlu, bereketli ve diri ömür süren",
      en: "Living with grace, vitality, and serenity",
    },
  },
  {
    name: "Fatma",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Zarafet, şefkat ve kötülükten arınmışlık",
      en: "Compassion, poise, and purity of heart",
    },
  },
  {
    name: "Hatice",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "İlk destek, bilgelik ve sarsılmaz vefa",
      en: "Wisdom, steadfast support, and loyalty",
    },
  },
  {
    name: "Meryem",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "İffet, kulluk bilinci ve dingin zarafet",
      en: "Devotion, serenity, and dignified grace",
    },
  },
  {
    name: "Esra",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Gece yolculuğu, manevi derinlik ve zarif hız",
      en: "Spiritual depth, grace, and quiet elevation",
    },
  },
  {
    name: "Büşra",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Müjde, ferahlık ve sevinçli haber",
      en: "Glad tidings, joy, and hopeful light",
    },
  },
  {
    name: "Kübra",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Büyük gönüllü, seçkin ve yüksek himmet",
      en: "Magnanimous, distinguished, and high-minded",
    },
  },
  {
    name: "Tuğba",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Güzellik, esenlik ve hayırlı gölge",
      en: "Blessedness, beauty, and peaceful shelter",
    },
  },
  {
    name: "Betül",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Temiz, arınmış ve gönlü hakikate dönük",
      en: "Pure-hearted, sincere, and devoted",
    },
  },
  {
    name: "Zehra",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Parlak, nurlu ve aydınlık yüzlü",
      en: "Radiant, luminous, and bright-spirited",
    },
  },
  {
    name: "Azra",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Saf, zarif ve incitilmemiş güzellik",
      en: "Pure, graceful, and untouched beauty",
    },
  },
  {
    name: "Asya",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Şifa veren, teselli ve güneşin doğduğu ufuk",
      en: "Comforting, healing, and dawn-lit horizon",
    },
  },
  {
    name: "Selin",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Gür akan berrak su ve tazelik",
      en: "Clear flowing water and fresh vitality",
    },
  },
  {
    name: "Hilal",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Yeni başlangıçları müjdeleyen ince ay",
      en: "Crescent moon heralding bright beginnings",
    },
  },
];

export const NAME_INSPIRATIONS_EN: readonly CuratedNameInspiration[] = [
  // Double-name pairings
  {
    name: "Oliver James",
    category: "double",
    gender: "male",
    meaning: {
      tr: "Barışçıl zarafet, sebat ve köklü asalet",
      en: "Peaceful olive branch paired with steadfast resolve",
    },
  },
  {
    name: "Clara Rose",
    category: "double",
    gender: "female",
    meaning: {
      tr: "Berrak ışık ve zamansız zarafet",
      en: "Radiant clarity paired with timeless grace",
    },
  },
  {
    name: "Noah Gabriel",
    category: "double",
    gender: "male",
    meaning: {
      tr: "Sükûnet, sabır ve ilham veren metanet",
      en: "Serene endurance paired with inspired strength",
    },
  },
  {
    name: "Maya Grace",
    category: "double",
    gender: "female",
    meaning: {
      tr: "Hayat pınarı, incelik ve lütufkâr duruş",
      en: "Spring of vitality paired with effortless elegance",
    },
  },
  {
    name: "Liam Alexander",
    category: "double",
    gender: "male",
    meaning: {
      tr: "Kararlı koruyucu, yüksek irade ve öncülük",
      en: "Resolute protector with bold vision and poise",
    },
  },
  {
    name: "Sophia Claire",
    category: "double",
    gender: "female",
    meaning: {
      tr: "Hikmet, duruluk ve aydınlık zihin",
      en: "Classical wisdom paired with luminous clarity",
    },
  },

  // Literary & classical inspirations
  {
    name: "Solomon",
    category: "literary",
    gender: "male",
    meaning: {
      tr: "Hikmet, barış ve ölçülü liderlik timsali",
      en: "Classical emblem of wisdom, peace, and discernment",
    },
  },
  {
    name: "Dante",
    category: "literary",
    gender: "male",
    meaning: {
      tr: "Kalıcı, dirençli ve edebî derinlik sahibi",
      en: "Enduring spirit of poetic vision and depth",
    },
  },
  {
    name: "Elias",
    category: "literary",
    gender: "male",
    meaning: {
      tr: "Yüksek sebat, berrak inanç ve dingin güç",
      en: "Steadfast conviction, clarity, and quiet strength",
    },
  },
  {
    name: "Julian",
    category: "literary",
    gender: "male",
    meaning: {
      tr: "Daimî gençlik, incelik ve klasik zarafet",
      en: "Youthful vitality with classical refinement",
    },
  },
  {
    name: "Aurora",
    category: "literary",
    gender: "female",
    meaning: {
      tr: "Şafak vakti, yeni başlangıç ve umut ışığı",
      en: "First light of dawn symbolizing renewal and hope",
    },
  },
  {
    name: "Aurelia",
    category: "literary",
    gender: "female",
    meaning: {
      tr: "Altın parıltı, asalet ve sıcak ihtişam",
      en: "Golden radiance, nobility, and warm poise",
    },
  },
  {
    name: "Iris",
    category: "literary",
    gender: "female",
    meaning: {
      tr: "Gökkuşağı köprüsü, zarafet ve ilham elçisi",
      en: "Rainbow bridge of harmony, color, and inspiration",
    },
  },
  {
    name: "Eve",
    category: "literary",
    gender: "female",
    meaning: {
      tr: "Hayat nefesi, canlılık ve başlangıç enerjisi",
      en: "Breath of life, vitality, and primal grace",
    },
  },

  // Classic single names (global pool covering all four elements & both genders)
  {
    name: "Liam",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Sarsılmaz irade ve güven veren koruyucu",
      en: "Strong-willed guardian with steady devotion",
    },
  },
  {
    name: "Noah",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Huzur, sabır ve yenilenme timsali",
      en: "Rest, patience, and calm renewal",
    },
  },
  {
    name: "Oliver",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Zeytin dalı; barış, denge ve bereket",
      en: "Olive tree symbolizing peace, balance, and abundance",
    },
  },
  {
    name: "Adam",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Toprağın köklü asaleti ve ilk insan hikmeti",
      en: "Grounded nobility rooted in earth and origin",
    },
  },
  {
    name: "David",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Sevilen, gönlü zengin ve cesur önder",
      en: "Beloved, courageous, and deeply heartfelt",
    },
  },
  {
    name: "Daniel",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Adalet duygusu, hikmet ve ince muhakeme",
      en: "Guided by justice, wisdom, and clear judgment",
    },
  },
  {
    name: "Gabriel",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "İlahî güç, berrak söz ve yüksek himmet",
      en: "Strength of spirit, clarity, and noble counsel",
    },
  },
  {
    name: "Joseph",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Bereket, sabır ve yüksek ahlâk nişanesi",
      en: "Abundance, patience, and admirable integrity",
    },
  },
  {
    name: "Leo",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Aslan yürekli cesaret ve doğal liderlik",
      en: "Lion-hearted courage and natural warmth",
    },
  },
  {
    name: "Theo",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Kıymetli armağan, berrak akıl ve nezaket",
      en: "Precious gift with thoughtful clarity and charm",
    },
  },
  {
    name: "Lucas",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Işık getiren, aydınlık ve ferah tabiat",
      en: "Bringer of light, clarity, and gentle warmth",
    },
  },
  {
    name: "Ethan",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Sağlam, güvenilir ve sebatkâr duruş",
      en: "Steadfast, enduring, and quietly resilient",
    },
  },
  {
    name: "James",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Klasik vakar, kararlılık ve vefa",
      en: "Timeless poise, resolve, and loyal character",
    },
  },
  {
    name: "Henry",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Yuva kuran, sorumluluk sahibi ve vakur",
      en: "Steadfast steward of home, duty, and grace",
    },
  },
  {
    name: "Arthur",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Asil, cesur ve ilkeli önderlik",
      en: "Noble, chivalrous, and principled leadership",
    },
  },
  {
    name: "Aaron",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Yüce dağ gibi vakur, aydınlık ve bilge",
      en: "Exalted, eloquent, and steadfast as a mountain",
    },
  },
  {
    name: "Isaac",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "Neşe, gönül ferahlığı ve sıcak tebessüm",
      en: "Joyful spirit, warmth, and light-hearted grace",
    },
  },
  {
    name: "Samuel",
    category: "classic",
    gender: "male",
    meaning: {
      tr: "İçten dinleyen, ölçülü ve hikmet sahibi",
      en: "Attentive wisdom, sincerity, and moral clarity",
    },
  },
  {
    name: "Maya",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Berrak su kaynağı, yaratıcılık ve canlılık",
      en: "Clear spring of water, creativity, and vitality",
    },
  },
  {
    name: "Clara",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Parlak, duru ve aydınlık gönüllü",
      en: "Bright, clear-hearted, and luminous",
    },
  },
  {
    name: "Sophia",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Derin hikmet, zarafet ve incelikli anlayış",
      en: "Timeless wisdom, poise, and refined insight",
    },
  },
  {
    name: "Elena",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Parıldayan ışık, zarif duruş ve sıcaklık",
      en: "Shining light, graceful presence, and warmth",
    },
  },
  {
    name: "Grace",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Lütuf, incelik ve dingin zarafet",
      en: "Elegance, kindness, and composed harmony",
    },
  },
  {
    name: "Alice",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Soylu tabiat, merak ve berrak zihin",
      en: "Noble nature with curiosity and bright spirit",
    },
  },
  {
    name: "Rose",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Gül zarafeti, sevgi ve kalıcı güzellik",
      en: "Classic emblem of beauty, devotion, and poise",
    },
  },
  {
    name: "Hannah",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Şefkat, merhamet ve zarif lütuf",
      en: "Compassion, favor, and gentle warmth",
    },
  },
  {
    name: "Sarah",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Asil hanımefendi, vakar ve cömertlik",
      en: "Noble-hearted, dignified, and gracious",
    },
  },
  {
    name: "Mary",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Dingin adanmışlık, saf sevgi ve vakar",
      en: "Serene devotion, beloved grace, and poise",
    },
  },
  {
    name: "Olivia",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Barış, uyum ve taze canlılık",
      en: "Peaceful olive branch of harmony and grace",
    },
  },
  {
    name: "Emma",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Bütünlük, kapsayıcı sevgi ve dingin güç",
      en: "Wholeness, warmth, and quietly grounded strength",
    },
  },
  {
    name: "Chloe",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Taze filiz, bahar canlılığı ve neşe",
      en: "Blooming freshness, spring vitality, and joy",
    },
  },
  {
    name: "Nora",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Onur, berrak ışık ve sade zarafet",
      en: "Honor, quiet radiance, and understated elegance",
    },
  },
  {
    name: "Lina",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Yumuşaklık, nezaket ve ince zarafet",
      en: "Tenderness, courtesy, and delicate grace",
    },
  },
  {
    name: "Zoe",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Hayat dolu enerji, neşe ve parlaklık",
      en: "Radiant life force, vibrancy, and spirit",
    },
  },
  {
    name: "Charlotte",
    category: "classic",
    gender: "female",
    meaning: {
      tr: "Özgür ruh, zarif kararlılık ve asalet",
      en: "Free-spirited grace with poise and resolve",
    },
  },
];

const ELEMENT_ORDER: readonly ElementType[] = ["ates", "hava", "su", "toprak"];

const COMPLEMENT_TIE_ORDER: Record<ElementType, readonly ElementType[]> = {
  ates: ["su", "toprak", "hava", "ates"],
  hava: ["toprak", "su", "ates", "hava"],
  su: ["ates", "toprak", "hava", "su"],
  toprak: ["hava", "ates", "su", "toprak"],
};

function normalizeTr(value: string): string {
  return value.trim().toLocaleLowerCase("tr-TR");
}

function getInspirationPool(lang: Language): readonly CuratedNameInspiration[] {
  return lang === "en" ? NAME_INSPIRATIONS_EN : NAME_INSPIRATIONS;
}

function getSingleNamePool(lang: Language): EnrichedNameInspiration[] {
  return getInspirationPool(lang)
    .filter((entry) => !entry.name.includes(" "))
    .map((entry) => {
      const analysis = analyzePerson(entry.name, "", "", lang);
      return {
        ...entry,
        arabic: analysis.person.arabic,
        ebcedTotal: analysis.combinedTotal,
        dominantElement: analysis.dominantElement.key,
      };
    });
}

export function getEnrichedInspirations(lang: Language): EnrichedNameInspiration[] {
  return getInspirationPool(lang).map((entry) => {
    const analysis = analyzePerson(entry.name, "", "", lang);
    return {
      ...entry,
      arabic: analysis.person.arabic,
      ebcedTotal: analysis.combinedTotal,
      dominantElement: analysis.dominantElement.key,
    };
  });
}

export function findWeakestElement(
  firstName: string,
  lang: Language = "tr"
): ElementType {
  const analysis = analyzePerson(firstName.trim(), "", "", lang);
  const counts = analysis.person.elementCounts;
  const minCount = Math.min(...ELEMENT_ORDER.map((el) => counts[el]));
  const preferredTieOrder = COMPLEMENT_TIE_ORDER[analysis.dominantElement.key];
  return preferredTieOrder.find((el) => counts[el] === minCount) ?? "toprak";
}

export type BalancerGenderFilter = "auto" | InspirationGender;

const KNOWN_MALE_NAMES = new Set([
  "ahmet", "mehmet", "muhammed", "mustafa", "ali", "veli", "hasan", "huseyin",
  "ibrahim", "ismail", "ishak", "yakup", "yusuf", "yunus", "omer", "osman",
  "ebubekir", "bekir", "adem", "nuh", "musa", "isa", "davut", "suleyman",
  "eren", "emre", "can", "cem", "kerem", "murat", "kemal", "sinan", "tarik",
  "furkan", "enes", "onur", "burak", "berk", "kaan", "kagan", "hakan", "gokhan",
  "orhan", "fatih", "yavuz", "selim", "bayezid", "cihan", "umut", "baris",
  "ozgur", "tolga", "serkan", "volkan", "arda", "mert", "emrah", "tuncay",
  "ugur", "yasin", "taha", "bilal", "salih", "halil", "kadir", "kadri",
  "recep", "saban", "ramazan", "bayram", "samet", "mahmut", "sadik", "harun",
  "eymen", "emir", "amir", "alp", "alper", "alperen", "batuhan", "metehan",
  "oguz", "oguzhan", "ilker", "koray", "tayfun", "cevdet", "ferhat", "faruk",
  "enver", "ihsan", "izzet", "cemal", "aziz", "hamza", "halit", "zeyd", "zeyn",
  "imran", "lokman", "idris", "yahya", "zekeriya", "eyyup", "selman", "kerim",
  "rahim", "malik", "nasir", "resit", "rayan", "samir", "akif", "abdullah",
  "abdurrahman", "abdulaziz", "abdulkadir", "abdulkerim", "abraham", "joseph",
  "jacob", "isaac", "ishmael", "adam", "noah", "moses", "david", "solomon",
  "jonah", "aaron", "gabriel", "jibril", "michael", "mikail", "daniel", "danyal",
  "ilyas", "omar", "umar", "muhammad", "mohammed", "mohammad", "yousef", "youssef",
  "ahmad", "oliver", "liam", "leo", "theo", "mateo", "george", "william", "henry",
  "alexander", "sebastian", "james", "luke", "thomas", "christopher", "philip",
  "lucas", "ethan", "beau", "elias", "julian", "arthur", "samuel", "dante",
]);

const KNOWN_FEMALE_NAMES = new Set([
  "ayse", "fatma", "hatice", "emine", "zeynep", "merve", "esra", "busra",
  "kubra", "tugba", "betul", "rumeysa", "sumeyye", "havva", "meryem", "asiye",
  "leyla", "zehra", "azra", "elif", "zeliha", "selin", "defne", "asli", "ece",
  "irem", "melis", "melisa", "yagmur", "nur", "nuran", "nuray", "hilal", "gamze",
  "ceren", "eylul", "nisan", "bahar", "damla", "seda", "sema", "sena", "sevda",
  "gizem", "ozge", "ozlem", "pinar", "yasemin", "nurgul", "gul", "gulsen",
  "melek", "mehtap", "derya", "esma", "huriye", "sukriye", "safiye", "necla",
  "nazli", "berna", "pelinsu", "ipek", "tuana", "duygu", "busenaz", "ilayda",
  "miray", "nihal", "seher", "suzan", "canan", "hira", "lina", "maya", "asya",
  "rukiye", "hacer", "nadiye", "selma", "aisha", "ayesha", "fatima", "khadija",
  "zainab", "zaynab", "sara", "sarah", "hannah", "mary", "eve", "sophia", "sofia",
  "charlotte", "catherine", "kate", "chloe", "zoe", "grace", "alice", "rose",
  "louise", "olivia", "emma", "clara", "monique", "dominique", "elena", "nora",
  "iris", "aurora", "aurelia", "claire",
]);

export function detectNameGender(firstName: string): InspirationGender {
  const token = normalizeTurkishKey(firstName.trim().split(/\s+/)[0] ?? "");
  if (!token) return "all";
  if (KNOWN_MALE_NAMES.has(token)) return "male";
  if (KNOWN_FEMALE_NAMES.has(token)) return "female";

  const matched =
    NAME_INSPIRATIONS.find(
      (entry) => !entry.name.includes(" ") && normalizeTurkishKey(entry.name) === token
    ) ??
    NAME_INSPIRATIONS_EN.find(
      (entry) => !entry.name.includes(" ") && normalizeTurkishKey(entry.name) === token
    );
  return matched?.gender ?? "all";
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getBalancingSecondNameSuggestions(
  firstName: string,
  lang: Language = "tr",
  count = 3,
  offset = 0,
  genderFilter: BalancerGenderFilter = "auto"
): BalancingSecondNameSuggestion[] {
  const trimmedFirst = firstName.trim();
  if (!trimmedFirst) return [];

  const firstAnalysis = analyzePerson(trimmedFirst, "", "", lang);
  if (firstAnalysis.letterCount === 0) return [];

  const targetElement = findWeakestElement(trimmedFirst, lang);
  const firstTokens = new Set(trimmedFirst.split(/\s+/).map(normalizeTr));
  const resolvedGender =
    genderFilter === "auto" ? detectNameGender(trimmedFirst) : genderFilter;

  const singlePool = getSingleNamePool(lang).filter((entry) => {
    if (firstTokens.has(normalizeTr(entry.name))) return false;
    if (resolvedGender === "all") return true;
    return entry.gender === resolvedGender || entry.gender === "all";
  });

  const exactMatches = singlePool.filter((entry) => entry.dominantElement === targetElement);
  const fallbackOthers = singlePool.filter((entry) => entry.dominantElement !== targetElement);
  const pool =
    exactMatches.length > count ? exactMatches : [...exactMatches, ...fallbackOthers];

  if (pool.length === 0) return [];

  const baseSeed = hashSeed(normalizeTurkishKey(trimmedFirst)) % pool.length;
  const normalizedOffset = (((baseSeed + offset) % pool.length) + pool.length) % pool.length;
  const rotated = [...pool.slice(normalizedOffset), ...pool.slice(0, normalizedOffset)];

  return rotated.slice(0, count).map((candidate) => {
    const combinedName = `${trimmedFirst} ${candidate.name}`;
    const combinedAnalysis = analyzePerson(combinedName, "", "", lang);
    return {
      firstName: trimmedFirst,
      secondName: candidate.name,
      combinedName,
      targetElement,
      secondMeaning: candidate.meaning[lang],
      combinedTotal: combinedAnalysis.combinedTotal,
      secondArabic: candidate.arabic,
      secondTotal: candidate.ebcedTotal,
    };
  });
}

export function suggestBalancingSecondName(
  firstName: string,
  lang: Language = "tr"
): BalancingSecondNameSuggestion | null {
  return getBalancingSecondNameSuggestions(firstName, lang, 1, 0)[0] ?? null;
}
