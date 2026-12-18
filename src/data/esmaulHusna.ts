export interface EsmaEntry {
  arabic: string;
  name: string;
  ebced: number;
  meaning: string;
}

/**
 * Selected Esmaul Husna entries with classical Kebir Ebced values
 * (calculated without the "El-" prefix, following standard Ebced tradition).
 */
export const ESMAUL_HUSNA: readonly EsmaEntry[] = [
  { arabic: "هو", name: "Hû", ebced: 11, meaning: "Mutlak zatı işaret eden ilahî isim" },
  { arabic: "احد", name: "Ehad", ebced: 13, meaning: "Tek, eşsiz ve bölünmez olan" },
  { arabic: "حي", name: "Hayy", ebced: 18, meaning: "Ezeli ve ebedi hayat sahibi" },
  { arabic: "ودود", name: "Vedûd", ebced: 20, meaning: "Çok seven ve sevilmeye en layık olan" },
  { arabic: "هادي", name: "Hâdî", ebced: 20, meaning: "Hidayet veren, doğru yolu gösteren" },
  { arabic: "حليم", name: "Halîm", ebced: 88, meaning: "Yumuşak huylu, acele etmeyen" },
  { arabic: "حكيم", name: "Hakîm", ebced: 78, meaning: "Her işi hikmetle yerli yerince yapan" },
  { arabic: "الله", name: "Allah", ebced: 66, meaning: "Bütün kemal sıfatları toplayan zat ismi" },
  { arabic: "وكيل", name: "Vekîl", ebced: 66, meaning: "Kendisine güvenilip dayanılan" },
  { arabic: "ولي", name: "Velî", ebced: 46, meaning: "Dost, yardımcı ve koruyucu" },
  { arabic: "مجيد", name: "Mecîd", ebced: 57, meaning: "Şanı yüce ve keremi bol olan" },
  { arabic: "حميد", name: "Hamîd", ebced: 62, meaning: "Her türlü övgüye layık olan" },
  { arabic: "عدل", name: "Adl", ebced: 104, meaning: "Mutlak adalet sahibi" },
  { arabic: "حق", name: "Hakk", ebced: 108, meaning: "Varlığı gerçek ve değişmez olan" },
  { arabic: "قوي", name: "Kavî", ebced: 116, meaning: "Gücü sınırsız olan" },
  { arabic: "لطيف", name: "Latîf", ebced: 129, meaning: "Lütfu ince, gizli hikmetlere vakıf" },
  { arabic: "سلام", name: "Selâm", ebced: 131, meaning: "Esenlik ve barış kaynağı" },
  { arabic: "صمد", name: "Samed", ebced: 134, meaning: "Her şeyin kendisine muhtaç olduğu" },
  { arabic: "مؤمن", name: "Mü’min", ebced: 136, meaning: "Güven veren, korkulardan emin kılan" },
  { arabic: "عليم", name: "Alîm", ebced: 150, meaning: "Her şeyi hakkıyla bilen" },
  { arabic: "جليل", name: "Celîl", ebced: 73, meaning: "Azamet ve yücelik sahibi" },
  { arabic: "عزيز", name: "Azîz", ebced: 94, meaning: "İzzet sahibi, mağlup edilemeyen" },
  { arabic: "جبار", name: "Cebbâr", ebced: 206, meaning: "Kırıkları onaran, iradesini yürüten" },
  { arabic: "كبير", name: "Kebîr", ebced: 232, meaning: "Büyüklüğü kavranamayan" },
  { arabic: "نور", name: "Nûr", ebced: 256, meaning: "Aydınlatan, nur kaynağı" },
  { arabic: "رحيم", name: "Rahîm", ebced: 258, meaning: "Merhameti ve şefkati kuşatan" },
  { arabic: "كريم", name: "Kerîm", ebced: 270, meaning: "Cömertliği ve ikramı sonsuz olan" },
  { arabic: "رحمن", name: "Rahmân", ebced: 298, meaning: "Bütün mahlukata merhamet eden" },
  { arabic: "رزاق", name: "Rezzâk", ebced: 308, meaning: "Maddi ve manevi rızık veren" },
  { arabic: "شهيد", name: "Şehîd", ebced: 319, meaning: "Her şeye şahit ve hazır olan" },
  { arabic: "رقيب", name: "Rakîb", ebced: 312, meaning: "Her an gözeten ve koruyan" },
  { arabic: "حسيب", name: "Hasîb", ebced: 80, meaning: "Her şeye kâfi gelen" },
  { arabic: "بصير", name: "Basîr", ebced: 302, meaning: "Her şeyi en ince ayrıntısıyla gören" },
  { arabic: "خبير", name: "Habîr", ebced: 812, meaning: "Gizli ve açık her şeyden haberdar" },
  { arabic: "فتاح", name: "Fettâh", ebced: 489, meaning: "Kapalı kapıları ve hayırları açan" },
  { arabic: "متين", name: "Metîn", ebced: 500, meaning: "Sarsılmaz güç ve dayanıklılık sahibi" },
  { arabic: "شكور", name: "Şekûr", ebced: 526, meaning: "Az iyiliğe çok karşılık veren" },
  { arabic: "قادر", name: "Kâdir", ebced: 305, meaning: "Her şeye gücü yeten" },
  { arabic: "مقتدر", name: "Muktedir", ebced: 744, meaning: "Kudret sahibi, dilediğini yapan" },
  { arabic: "غفور", name: "Gafûr", ebced: 1286, meaning: "Bağışlaması çok olan" },
  { arabic: "غني", name: "Ganî", ebced: 1060, meaning: "Gerçek zenginlik sahibi, müstağni" },
  { arabic: "مغني", name: "Mugnî", ebced: 1100, meaning: "Zenginlik ve yetkinlik veren" },
  { arabic: "صبور", name: "Sabûr", ebced: 298, meaning: "Çok sabırlı, acele hüküm vermeyen" },
  { arabic: "شافي", name: "Şâfî", ebced: 391, meaning: "Şifa ve afiyet veren" },
];
