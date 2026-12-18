import type { ElementType } from "./ebcedAlphabet";

export interface ElementProfile {
  key: ElementType;
  turkishName: string;
  classicalName: string;
  temperament: string;
  summary: string;
  lifeImpact: string;
  careerAndRelations: string;
  balancingAdvice: string;
}

export const ELEMENT_PROFILES: Record<ElementType, ElementProfile> = {
  ates: {
    key: "ates",
    turkishName: "Ateş",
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
    turkishName: "Hava",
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
    turkishName: "Su",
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
    turkishName: "Toprak",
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
};

export interface ClassicalWisdomNote {
  title: string;
  moralTheme: string;
  reflection: string;
}

export const CLASSICAL_WISDOM_NOTES: Record<ElementType, ClassicalWisdomNote> = {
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
};
