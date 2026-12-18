import type { Language } from "@/src/lib/i18n";
import type { ElementType } from "./ebcedAlphabet";

export interface ElementProfile {
  key: ElementType;
  name: string;
  classicalName: string;
  temperament: string;
  summary: string;
  lifeImpact: string;
  careerAndRelations: string;
  balancingAdvice: string;
}

export const ELEMENT_PROFILES_BY_LANG: Record<Language, Record<ElementType, ElementProfile>> = {
  tr: {
    ates: {
      key: "ates",
      name: "Ateş",
      classicalName: "Nârî",
      temperament: "Sıcak ve Kuru",
      summary: "İrade, yüksek yaşam enerjisi, öncülük ve hızlı karar alma eğilimini simgeler.",
      lifeImpact:
        "İsimde Ateş harflerinin baskın olması; kişiye girişimci bir ruh, görünürlük ve kriz anlarında inisiyatif alma gücü verir.",
      careerAndRelations:
        "Liderlik, yöneticilik ve sahne önü rollerde parlar; ilişkilerde ise tutkulu fakat sabırsızlığa açık bir dinamik taşır.",
      balancingAdvice:
        "Hızlı parlayan enerjiyi dengelemek için Su ve Toprak unsurlarının temsil ettiği sabır, dinleme ve istikrar pratikleri faydalıdır.",
    },
    hava: {
      key: "hava",
      name: "Hava",
      classicalName: "Hevâî",
      temperament: "Sıcak ve Nemli",
      summary: "Zihin açıklığı, iletişim, merak, esneklik ve fikir üretme gücünü simgeler.",
      lifeImpact:
        "Hava unsuru baskın isimler; kelimelerle bağ kurma, öğrenme hızı ve farklı çevrelerle kolay uyum sağlama yatkınlığı taşır.",
      careerAndRelations:
        "Eğitim, yazarlık, diplomasi, ticaret ve iletişim odaklı alanlarda verimlidir; ilişkilerde diyalog ve zihinsel paylaşım arar.",
      balancingAdvice:
        "Dağılmaya meyilli zihinsel hareketliliği Toprak unsurunun düzenli planlama ve somut tamamlama disipliniyle dengelemek güç katar.",
    },
    su: {
      key: "su",
      name: "Su",
      classicalName: "Mâî",
      temperament: "Soğuk ve Nemli",
      summary: "Sezgi, empati, derinlik, estetik duyarlılık ve akışkan uyumu simgeler.",
      lifeImpact:
        "Su harflerinin ağırlığı; insan sarraflığı, sanatsal algı, içgörü ve çevrenin ruh hâlini kolay okuyabilme özelliği kazandırır.",
      careerAndRelations:
        "Danışmanlık, sanat, psikoloji, tasarım ve şifa temalı işlerde derinleşir; ilişkilerde sadakat ve duygusal derinlik ön plandadır.",
      balancingAdvice:
        "Aşırı duygusal yüklenmeyi önlemek için sınır koyma ve Ateş unsurunun netleştirici kararlılığından beslenmek denge sağlar.",
    },
    toprak: {
      key: "toprak",
      name: "Toprak",
      classicalName: "Türâbî / Hâkî",
      temperament: "Soğuk ve Kuru",
      summary: "Sabır, kararlılık, güvenilirlik, somut üretim ve köklülüğü simgeler.",
      lifeImpact:
        "Toprak unsuru baskın isimler; uzun vadeli hedeflere sadık kalma, zorluklar karşısında metanet ve güven telkin etme eğilimi taşır.",
      careerAndRelations:
        "Mühendislik, finans, hukuk, zanaat ve kurumsal yapılarda kalıcı iz bırakır; ilişkilerde vefa ve istikrar arayışı belirgindir.",
      balancingAdvice:
        "Katılaşma veya aşırı temkinlilik eğilimine karşı Hava unsurunun esnekliğini ve yeni fikirlere açıklığını davet etmek yararlıdır.",
    },
  },
  en: {
    ates: {
      key: "ates",
      name: "Fire",
      classicalName: "Nārī",
      temperament: "Hot & Dry",
      summary: "Symbolizes willpower, vital energy, pioneering spirit, and decisive action.",
      lifeImpact:
        "A predominance of Fire letters in a name reflects an enterprising disposition, natural visibility, and the courage to take initiative in pivotal moments.",
      careerAndRelations:
        "Shines in leadership, management, and public-facing roles; in relationships, brings warmth and passion alongside a tendency toward impatience.",
      balancingAdvice:
        "To temper swift, blazing energy, cultivate the patience, attentive listening, and steadiness symbolized by the Water and Earth elements.",
    },
    hava: {
      key: "hava",
      name: "Air",
      classicalName: "Hawā’ī",
      temperament: "Hot & Moist",
      summary: "Symbolizes mental clarity, eloquence, curiosity, adaptability, and ideation.",
      lifeImpact:
        "Names rich in Air letters reflect a gift for connecting through words, rapid learning, and ease in harmonizing across diverse circles.",
      careerAndRelations:
        "Flourishes in education, writing, diplomacy, commerce, and communication-driven fields; seeks dialogue and intellectual exchange in relationships.",
      balancingAdvice:
        "Grounding scattered mental activity with the structured planning and tangible follow-through of the Earth element brings lasting strength.",
    },
    su: {
      key: "su",
      name: "Water",
      classicalName: "Mā’ī",
      temperament: "Cold & Moist",
      summary: "Symbolizes intuition, empathy, emotional depth, aesthetic sensitivity, and fluid harmony.",
      lifeImpact:
        "A predominance of Water letters confers keen discernment of character, artistic perception, inner insight, and sensitivity to the emotional climate around one.",
      careerAndRelations:
        "Deepens in counseling, the arts, psychology, design, and healing work; values loyalty and emotional sincerity in close bonds.",
      balancingAdvice:
        "To prevent emotional overextension, practice clear personal boundaries and draw on the clarifying decisiveness of the Fire element.",
    },
    toprak: {
      key: "toprak",
      name: "Earth",
      classicalName: "Turābī / Khākī",
      temperament: "Cold & Dry",
      summary: "Symbolizes patience, steadfastness, reliability, tangible craft, and rootedness.",
      lifeImpact:
        "Names weighted toward Earth reflect endurance toward long-term goals, composure under adversity, and a reassuring presence that inspires trust.",
      careerAndRelations:
        "Leaves an enduring mark in engineering, finance, law, craftsmanship, and institutional stewardship; seeks fidelity and stability in relationships.",
      balancingAdvice:
        "To counter rigidity or excessive caution, invite the flexibility and openness to fresh ideas symbolized by the Air element.",
    },
  },
};

export interface ClassicalWisdomNote {
  title: string;
  moralTheme: string;
  reflection: string;
}

export const CLASSICAL_WISDOM_NOTES_BY_LANG: Record<
  Language,
  Record<ElementType, ClassicalWisdomNote>
> = {
  tr: {
    ates: {
      title: "Hikmet ve Cesaret Dengesi",
      moralTheme: "Şecaat & İtidal",
      reflection:
        "Klasik ahlâk geleneğinde Nârî (Ateş) mizacı yüksek azim ve gayreti temsil eder; haklıya sahip çıkmak ve öfkeyi hilm ile dizginlemek bu tabiatı kemâle erdirir.",
    },
    hava: {
      title: "Söz ve Hikmet Sorumluluğu",
      moralTheme: "Fesahat & Tevazu",
      reflection:
        "Hevâî (Hava) mizacı kelâm, anlayış ve iletişim kabiliyetini simgeler; güzel sözün gönül yapıcı olması ve ilmin tevazu ile taşınması esas görülür.",
    },
    su: {
      title: "Şefkat ve Gönül İnceliği",
      moralTheme: "Merhamet & Sükûnet",
      reflection:
        "Mâî (Su) mizacı merhamet, sezgi ve yumuşak huyluluğu öne çıkarır; su gibi arındırıcı, kırıcı olmadan birleştirici bir üslup bu tabiatın özüdür.",
    },
    toprak: {
      title: "Sebat ve Emanet Bilinci",
      moralTheme: "Vefa & İstikamet",
      reflection:
        "Türâbî (Toprak) mizacı sabır, vefa ve güvenilirliği ifade eder; verilen söze sadakat ve ölçülü adımlarla kalıcı hayırlar üretmek bu mizacın meyvesidir.",
    },
  },
  en: {
    ates: {
      title: "Balance of Wisdom & Courage",
      moralTheme: "Shajā‘ah & Moderation",
      reflection:
        "In the classical ethical tradition, the Nārī (Fire) temperament signifies high resolve and zeal; standing up for what is right while restraining anger with forbearance (hilm) brings this nature to maturity.",
    },
    hava: {
      title: "Stewardship of Speech & Knowledge",
      moralTheme: "Eloquence & Humility",
      reflection:
        "The Hawā’ī (Air) temperament symbolizes speech, comprehension, and communication; speaking words that mend hearts and carrying knowledge with humility are held as essential virtues.",
    },
    su: {
      title: "Compassion & Refinement of Heart",
      moralTheme: "Mercy & Serenity",
      reflection:
        "The Mā’ī (Water) temperament highlights mercy, intuition, and gentleness of character; a purifying presence that unites without wounding lies at the heart of this nature.",
    },
    toprak: {
      title: "Steadfastness & Sense of Trust",
      moralTheme: "Fidelity & Uprightness",
      reflection:
        "The Turābī (Earth) temperament expresses patience, loyalty, and trustworthiness; honoring one's word and cultivating enduring good through measured steps are the fruits of this nature.",
    },
  },
};

export function getElementProfile(key: ElementType, lang: Language = "tr"): ElementProfile {
  return ELEMENT_PROFILES_BY_LANG[lang][key];
}

export function getClassicalWisdomNote(
  key: ElementType,
  lang: Language = "tr"
): ClassicalWisdomNote {
  return CLASSICAL_WISDOM_NOTES_BY_LANG[lang][key];
}
