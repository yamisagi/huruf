import type { ElementType } from "./ebcedAlphabet";

export interface TranslationDictionary {
  languageSwitcher: {
    groupLabel: string;
    switchToTr: string;
    switchToEn: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    startAnalysis: string;
    referenceTable: string;
  };
  workspace: {
    tabListLabel: string;
    analysisTab: string;
    compatibilityTab: string;
    classicalInspiration: string;
    doubleNameExample: string;
  };
  studio: {
    panelLabel: string;
    closeLabel: string;
    modeInspiration: string;
    modeBalancer: string;
    filterAll: string;
    filterDouble: string;
    filterLiterary: string;
    elementAll: string;
    shuffleButton: string;
    shuffleSuggestionsButton: string;
    applyButton: string;
    appliedBadge: string;
    ebcedPrefix: string;
    combinedEbcedPrefix: string;
    noMatches: string;
    balancerIntro: string;
    starterLabel: string;
    currentFirstLabel: string;
    weakestElementLabel: string;
    emptyBalancerHint: string;
  };
  form: {
    headingSr: string;
    personNameLabel: string;
    personNamePlaceholder: string;
    personNameHint: string;
    motherNameLabel: string;
    optionalHint: string;
    motherNamePlaceholder: string;
    motherNameHint: string;
    manualToggle: string;
    customArabicLabel: string;
    clearButton: string;
    customArabicPlaceholder: string;
  };
  analysis: {
    emptyState: string;
    orthographyEyebrow: string;
    curatedBadge: string;
    phoneticBadge: string;
    motherPrefix: string;
    ebcedKebirLabel: string;
    ebcedSagirLabel: string;
    letterCountUnit: string;
    wisdomPrefix: string;
    moralReflectionHint: string;
    personBreakdownTitle: string;
    motherBreakdownTitle: string;
    totalLabel: string;
  };
  elements: Record<
    ElementType,
    {
      short: string;
      badge: string;
      filterLabel: string;
    }
  > & {
    sectionTitle: string;
    dominantLabel: string;
    summaryLabel: string;
    lifeImpactLabel: string;
    balancingAdviceLabel: string;
    formatPercent: (pct: number) => string;
  };
  esma: {
    sectionTitle: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    valuePrefix: string;
    exactMatch: string;
    diffPrefix: string;
  };
  compatibility: {
    headingSr: string;
    guidanceBeforeTab: string;
    guidanceTabName: string;
    guidanceAfterTab: string;
    firstNameLabel: string;
    firstNamePlaceholder: string;
    secondNameLabel: string;
    secondNamePlaceholder: string;
    ebcedPrefix: string;
    combinedPrefix: string;
    sagirPrefix: string;
    summaryTitle: string;
    emptyState: string;
    formatScore: (score: number) => string;
  };
  reference: {
    tableTitle: string;
    tableSubtitle: string;
    allFilterLabel: string;
    chronogramTitle: string;
    chronogramBeforeYear: string;
    chronogramYear: string;
    chronogramBetween: string;
    chronogramWord: string;
    chronogramAfterWord: string;
    chronogramResultLabel: string;
    bibliographyTitle: string;
    bib1Strong: string;
    bib1Body: string;
    bib2Strong: string;
    bib2Body: string;
    bib3Strong: string;
    bib3Body: string;
    disclaimerStrong: string;
    disclaimerBody: string;
  };
  footer: {
    text: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
  };
}

export const translations: Record<"tr" | "en", TranslationDictionary> = {
  tr: {
    languageSwitcher: {
      groupLabel: "Dil seçimi",
      switchToTr: "Türkçeye geç",
      switchToEn: "Switch to English",
    },
    hero: {
      eyebrow: "Klasik Ebced-i Kebîr & Anâsır-ı Erbaa",
      title: "Hurûf",
      subtitle:
        "Harflerin kadim sayısal değerleri üzerinden isimlerin Osmanlıca imlâsını, dört unsur dengesini, Ebced-i Sağîr özetini ve Esmâü'l-Hüsnâ tevafukunu keşfedin.",
      startAnalysis: "Analize Başla",
      referenceTable: "28 Harf Ebced Tablosu",
    },
    workspace: {
      tabListLabel: "Ebced analiz modları",
      analysisTab: "İsim & Mizaç Analizi",
      compatibilityTab: "İki İsim Uyumu",
      classicalInspiration: "Klasik İsim İlhamı",
      doubleNameExample: "Çift İsim Atölyesi",
    },
    studio: {
      panelLabel: "İsim İlhamı ve Çift İsim Atölyesi",
      closeLabel: "Atölyeyi kapat",
      modeInspiration: "Klasik İlham",
      modeBalancer: "Dengeleyici Çift İsim Atölyesi",
      filterAll: "Tümü",
      filterDouble: "Çift İsim",
      filterLiterary: "Edebî & Tarihî",
      elementAll: "Tüm Unsurlar",
      shuffleButton: "Rastgele İlham",
      shuffleSuggestionsButton: "Yenile",
      applyButton: "Uygula",
      appliedBadge: "Seçili",
      ebcedPrefix: "Ebced:",
      combinedEbcedPrefix: "Ortak Ebced:",
      noMatches: "Bu filtrede eşleşen isim bulunamadı.",
      balancerIntro:
        "İlk isimdeki en düşük unsuru tamamlayan ikinci isim önerileriyle dört unsur uyumunu güçlendirin.",
      starterLabel: "Örnek İlk İsim:",
      currentFirstLabel: "İlk İsim:",
      weakestElementLabel: "En Zayıf Unsur:",
      emptyBalancerHint:
        "Dengeleyici ikinci isim önerileri görmek için yukarıdan bir ilk isim seçin veya Kişi Adı alanına yazın.",
    },
    form: {
      headingSr: "İsim ve Anne Adı Ebced Formu",
      personNameLabel: "Kişi Adı",
      personNamePlaceholder: "Örn. Ahmet, Zeynep veya Ahmet Emre",
      personNameHint:
        "Birden fazla ad için arada boşluk bırakarak birlikte yazın. İsimler Osmanlıca imlâ sözlüğüyle otomatik eşleşir.",
      motherNameLabel: "Anne Adı",
      optionalHint: "(İsteğe bağlı)",
      motherNamePlaceholder: "Örn. Fatma, Ayşe",
      motherNameHint: "İsterseniz geleneksel ebced toplamına anne adını da dahil edebilirsiniz.",
      manualToggle: "Osmanlıca / Arapça imlâyı elle düzenle",
      customArabicLabel: "Özel Arapça / Osmanlıca Yazım (Kişi Adı yerine geçer)",
      clearButton: "Temizle",
      customArabicPlaceholder: "Örn. محمد veya عبرت",
    },
    analysis: {
      emptyState: "Analiz görmek için yukarıya bir isim yazın veya örneklerden birini seçin.",
      orthographyEyebrow: "Osmanlıca İmlâ",
      curatedBadge: "Sözlükten Doğrulanmış İmlâ",
      phoneticBadge: "Fonetik Kural Çevirisi",
      motherPrefix: "Anne",
      ebcedKebirLabel: "Ebced-i Kebîr",
      ebcedSagirLabel: "Ebced-i Sağîr:",
      letterCountUnit: "Harf",
      wisdomPrefix: "Hüsn-i İsim & Ahlâkî Tefekkür",
      moralReflectionHint: "İsimlerin gerçek değeri güzel manâ ve güzel ahlâk temennisindedir.",
      personBreakdownTitle: "Kişi Adı Harf Dökümü",
      motherBreakdownTitle: "Anne Adı Harf Dökümü",
      totalLabel: "Toplam",
    },
    elements: {
      ates: { short: "Ateş", badge: "Ateş (Nârî)", filterLabel: "Ateş (Nârî)" },
      hava: { short: "Hava", badge: "Hava (Hevâî)", filterLabel: "Hava (Hevâî)" },
      su: { short: "Su", badge: "Su (Mâî)", filterLabel: "Su (Mâî)" },
      toprak: { short: "Toprak", badge: "Toprak (Hâkî)", filterLabel: "Toprak (Hâkî)" },
      sectionTitle: "Anâsır-ı Erbaa (Dört Unsur) Dengesi",
      dominantLabel: "Baskın tabiat:",
      summaryLabel: "Mizaç Özeti:",
      lifeImpactLabel: "Hayat & İlişki Yansıması:",
      balancingAdviceLabel: "Dengeleme Önerisi:",
      formatPercent: (pct) => `%${pct}`,
    },
    esma: {
      sectionTitle: "Esmâü'l-Hüsnâ Rezonansı",
      subtitlePrefix: "Toplam ebced değerinize (",
      subtitleSuffix: ") sayısal olarak en yakın klasik esmâ eşleşmeleri",
      valuePrefix: "Ebced:",
      exactMatch: "Tam sayısal tevafuk",
      diffPrefix: "Fark:",
    },
    compatibility: {
      headingSr: "İki İsim Uyumu Formu",
      guidanceBeforeTab:
        "Bu alan iki farklı kişinin isim uyumunu karşılaştırmak içindir. Tek bir kişiye iki isim koyacaksanız ",
      guidanceTabName: "İsim Analizi",
      guidanceAfterTab: " sekmesindeki Kişi Adı alanına aralarında boşluk bırakarak birlikte yazın.",
      firstNameLabel: "Birinci İsim",
      firstNamePlaceholder: "Örn. Yusuf",
      secondNameLabel: "İkinci İsim",
      secondNamePlaceholder: "Örn. Zeynep",
      ebcedPrefix: "Ebced:",
      combinedPrefix: "Ortak Ebced:",
      sagirPrefix: "Sağîr:",
      summaryTitle: "Unsur & Mizaç Etkileşimi",
      emptyState: "Uyum analizi için her iki isim alanını da doldurun.",
      formatScore: (score) => `%${score}`,
    },
    reference: {
      tableTitle: "28 Harf Asıl Ebced & Dört Unsur Tablosu",
      tableSubtitle: "Klasik tertip (Ebced, Hevvez, Huttî, Kelemen, Sa‘fes, Karaşet, Sehaz, Dazığ)",
      allFilterLabel: "Tümü (28)",
      chronogramTitle: "Edebiyatta Tarih Düşürme Örneği",
      chronogramBeforeYear:
        "Divan edebiyatında önemli olayların hicrî yılı, harflerin ebced değerleriyle mısralara gizlenirdi. Mevlânâ Celâleddîn-i Rûmî'nin vefat yılı olan ",
      chronogramYear: "Hicrî 672",
      chronogramBetween: " için ",
      chronogramWord: "“İbret”",
      chronogramAfterWord: " kelimesi tarih düşülmüştür:",
      chronogramResultLabel: "672 (Hicrî Vefat Yılı)",
      bibliographyTitle: "Güvenilir Kaynakça",
      bib1Strong: "TDV İslâm Ansiklopedisi:",
      bib1Body: " “Ebced”, “Cifir” ve “Tarih Düşürme” maddeleri.",
      bib2Strong: "Prof. Dr. İsmail Yakıt:",
      bib2Body: " Türk-İslâm Kültüründe Ebced Hesabı ve Tarih Düşürme (Ötüken Neşriyat).",
      bib3Strong: "İbn Haldûn:",
      bib3Body: " Mukaddime (Harflerin dört unsura dağılımı ve klasik sembolizm).",
      disclaimerStrong: "Kültürel ve Metodolojik Not:",
      disclaimerBody:
        " Ebced hesabı ve Anâsır-ı Erbaa yorumları; İslâm-Osmanlı kültür tarihinin edebî, tasavvufî ve tarih düşürme geleneğinin bir parçasıdır. Fal, yıldızname veya gayb hükmü taşımaz; yalnızca kültürel ve edebî farkındalık amacıyla sunulmuştur.",
    },
    footer: {
      text: "Hurûf — Klasik Ebced-i Kebîr ve Osmanlıca İmlâ Rehberi",
    },
    notFound: {
      title: "Sayfa Bulunamadı",
      description:
        "Aradığınız sayfa taşınmış veya mevcut olmayabilir. Ana çalışma alanına dönerek ebced ve mizaç analizine devam edebilirsiniz.",
      backHome: "Ana Sayfaya Dön",
    },
  },
  en: {
    languageSwitcher: {
      groupLabel: "Language selection",
      switchToTr: "Switch to Turkish",
      switchToEn: "Switch to English",
    },
    hero: {
      eyebrow: "Classical Abjad al-Kabīr & Anâsır-ı Erbaa",
      title: "Hurûf",
      subtitle:
        "Explore the Ottoman orthography of names through classical letter numerals, Four Elements (Anâsır-ı Erbaa) balance, Abjad al-Saghīr reduction, and Asmā' al-Husnā resonance.",
      startAnalysis: "Start Analysis",
      referenceTable: "28-Letter Abjad Table",
    },
    workspace: {
      tabListLabel: "Abjad analysis modes",
      analysisTab: "Name & Temperament Analysis",
      compatibilityTab: "Two-Name Compatibility",
      classicalInspiration: "Classical Name Inspiration",
      doubleNameExample: "Double-Name Studio",
    },
    studio: {
      panelLabel: "Name Inspiration & Double-Name Studio",
      closeLabel: "Close studio",
      modeInspiration: "Classical Inspiration",
      modeBalancer: "Balancing Double-Name Studio",
      filterAll: "All",
      filterDouble: "Double",
      filterLiterary: "Literary",
      elementAll: "All Elements",
      shuffleButton: "Shuffle",
      shuffleSuggestionsButton: "Shuffle Suggestions",
      applyButton: "Apply",
      appliedBadge: "Active",
      ebcedPrefix: "Abjad:",
      combinedEbcedPrefix: "Combined Abjad:",
      noMatches: "No matching names found for this filter.",
      balancerIntro:
        "Strengthen Four-Element harmony by pairing a first name with a second name rich in its weakest element.",
      starterLabel: "Starter First Name:",
      currentFirstLabel: "First Name:",
      weakestElementLabel: "Weakest Element:",
      emptyBalancerHint:
        "Pick a starter first name above or enter one in Given Name to see balancing second-name suggestions.",
    },
    form: {
      headingSr: "Name and Mother's Name Abjad Form",
      personNameLabel: "Given Name",
      personNamePlaceholder: "e.g. Ahmet, Zeynep, or Ahmet Emre",
      personNameHint:
        "For compound names, enter them together separated by a space. Names automatically match the Ottoman orthography dictionary.",
      motherNameLabel: "Mother's Name",
      optionalHint: "(Optional)",
      motherNamePlaceholder: "e.g. Fatma, Ayşe",
      motherNameHint: "Optionally include the mother's name in the traditional Abjad calculation.",
      manualToggle: "Edit Ottoman / Arabic orthography manually",
      customArabicLabel: "Custom Arabic / Ottoman Script (Overrides Given Name)",
      clearButton: "Clear",
      customArabicPlaceholder: "e.g. محمد or عبرت",
    },
    analysis: {
      emptyState: "Enter a name above or choose one of the examples to view the analysis.",
      orthographyEyebrow: "Ottoman Orthography",
      curatedBadge: "Dictionary-Verified Orthography",
      phoneticBadge: "Phonetic Rule Transliteration",
      motherPrefix: "Mother",
      ebcedKebirLabel: "Abjad al-Kabīr",
      ebcedSagirLabel: "Abjad al-Saghīr:",
      letterCountUnit: "Letters",
      wisdomPrefix: "Husn al-Ism & Moral Reflection",
      moralReflectionHint: "The true worth of a name lies in noble meaning and virtuous character.",
      personBreakdownTitle: "Given Name Letter Breakdown",
      motherBreakdownTitle: "Mother's Name Letter Breakdown",
      totalLabel: "Total",
    },
    elements: {
      ates: { short: "Fire", badge: "Fire (Nārī)", filterLabel: "Fire (Nārī)" },
      hava: { short: "Air", badge: "Air (Hawā’ī)", filterLabel: "Air (Hawā’ī)" },
      su: { short: "Water", badge: "Water (Mā’ī)", filterLabel: "Water (Mā’ī)" },
      toprak: { short: "Earth", badge: "Earth (Turābī)", filterLabel: "Earth (Turābī)" },
      sectionTitle: "Anâsır-ı Erbaa (Classical Temperament) Balance",
      dominantLabel: "Dominant temperament:",
      summaryLabel: "Temperament Summary:",
      lifeImpactLabel: "Life & Interpersonal Reflection:",
      balancingAdviceLabel: "Balancing Counsel:",
      formatPercent: (pct) => `${pct}%`,
    },
    esma: {
      sectionTitle: "Asmā' al-Husnā Resonance",
      subtitlePrefix: "Classical Divine Names numerically closest to your combined Abjad value (",
      subtitleSuffix: ")",
      valuePrefix: "Abjad:",
      exactMatch: "Exact numerical correspondence",
      diffPrefix: "Difference:",
    },
    compatibility: {
      headingSr: "Two-Name Compatibility Form",
      guidanceBeforeTab:
        "This section compares the temperament harmony of two different people. To analyze a single person with two given names, enter them together with a space in the Given Name field under ",
      guidanceTabName: "Name & Temperament Analysis",
      guidanceAfterTab: ".",
      firstNameLabel: "First Name",
      firstNamePlaceholder: "e.g. Yusuf",
      secondNameLabel: "Second Name",
      secondNamePlaceholder: "e.g. Zeynep",
      ebcedPrefix: "Abjad:",
      combinedPrefix: "Combined Abjad:",
      sagirPrefix: "Saghīr:",
      summaryTitle: "Element & Temperament Interaction",
      emptyState: "Fill in both name fields to view the compatibility analysis.",
      formatScore: (score) => `${score}%`,
    },
    reference: {
      tableTitle: "28-Letter Classical Abjad & Four Elements Table",
      tableSubtitle:
        "Classical mnemonic order (Abjad, Hawwaz, Huttī, Kalaman, Sa‘fas, Qarashat, Thakhadh, Dazagh)",
      allFilterLabel: "All (28)",
      chronogramTitle: "Literary Chronogram (Tārīkh) Example",
      chronogramBeforeYear:
        "In Classical Ottoman (Divan) literature, the Hijri year of milestone events was encoded into verses via letter values. For the passing of Mawlānā Jalāl al-Dīn Rūmī in ",
      chronogramYear: "672 AH",
      chronogramBetween: ", the word ",
      chronogramWord: "“Ibrat”",
      chronogramAfterWord: " serves as a celebrated chronogram:",
      chronogramResultLabel: "672 (Hijri Year of Passing)",
      bibliographyTitle: "Scholarly References",
      bib1Strong: "TDV Encyclopedia of Islam:",
      bib1Body: " Entries on “Ebced” (Abjad), “Cifir”, and “Tarih Düşürme” (Chronograms).",
      bib2Strong: "Prof. Dr. İsmail Yakıt:",
      bib2Body:
        " Türk-İslâm Kültüründe Ebced Hesabı ve Tarih Düşürme (Abjad & Chronograms in Turko-Islamic Culture, Ötüken).",
      bib3Strong: "Ibn Khaldūn:",
      bib3Body: " The Muqaddimah (Classification of letters by the four elements and classical symbolism).",
      disclaimerStrong: "Cultural & Methodological Note:",
      disclaimerBody:
        " Abjad calculations and Four Elements (Anâsır-ı Erbaa) reflections belong to the literary, Sufi, and chronogram traditions of Islamic-Ottoman cultural history. This is a cultural and literary tool only—it is NOT fortune-telling, astrology, or divination.",
    },
    footer: {
      text: "Hurûf — Classical Abjad al-Kabīr & Ottoman Orthography Guide",
    },
    notFound: {
      title: "Page Not Found",
      description:
        "The page you are looking for may have been moved or no longer exists. Return to the main workspace to continue your Abjad and temperament analysis.",
      backHome: "Return to Home",
    },
  },
};
