import { NAME_DICTIONARY } from "@/src/data/nameDictionary";

export type TransliterationLang = "tr" | "en";

const HAS_ARABIC_REGEX = /[\u0600-\u06FF]/;
const HAS_TURKISH_SPECIFIC_REGEX = /[çğıöşüÇĞİÖŞÜ]/;
const HAS_ENGLISH_HINT_REGEX = /[qwxQWX]|(?:sh|ch|th|dh|ph|zh|ck|qu|ee|oo|ea|ou)/i;

const TR_BACK_VOWELS = new Set(["a", "ı", "o", "u"]);
const TR_ALL_VOWELS = new Set(["a", "e", "ı", "i", "o", "ö", "u", "ü"]);

const LATIN_TO_OTTOMAN_TR: Record<string, string> = {
  a: "ا",
  b: "ب",
  c: "ج",
  ç: "چ",
  d: "د",
  e: "ا",
  f: "ف",
  g: "گ",
  ğ: "غ",
  h: "ه",
  ı: "ي",
  i: "ي",
  j: "ژ",
  k: "ك",
  l: "ل",
  m: "م",
  n: "ن",
  o: "و",
  ö: "و",
  p: "پ",
  r: "ر",
  s: "س",
  ş: "ش",
  t: "ت",
  u: "و",
  ü: "و",
  v: "و",
  y: "ي",
  z: "ز",
  q: "ق",
  w: "و",
  x: "كس",
};

const LATIN_TO_ARABIC_EN: Record<string, string> = {
  a: "ا",
  b: "ب",
  c: "ك",
  d: "د",
  e: "",
  f: "ف",
  g: "گ",
  h: "ه",
  i: "ي",
  j: "ج",
  k: "ك",
  l: "ل",
  m: "م",
  n: "ن",
  o: "و",
  p: "پ",
  q: "ق",
  r: "ر",
  s: "س",
  t: "ت",
  u: "و",
  v: "و",
  w: "و",
  x: "كس",
  y: "ي",
  z: "ز",
};

const EN_MAGIC_E_CONSONANTS = new Set([
  "b", "c", "d", "f", "g", "j", "k", "l", "m", "n", "p", "s", "t", "v", "w", "x", "z",
]);
const EN_VOICED_BEFORE_FINAL_S = new Set(["m", "n", "l", "r", "d", "g", "b", "v"]);

const EN_DIGRAPHS: readonly [string, string][] = [
  ["sch", "ش"],
  ["eau", "و"],
  ["ght", "ت"],
  ["igh", "اي"],
  ["tion", "شن"],
  ["sh", "ش"],
  ["kh", "خ"],
  ["gh", "غ"],
  ["ph", "ف"],
  ["dh", "ذ"],
  ["zh", "ژ"],
  ["wh", "و"],
  ["rh", "ر"],
  ["ck", "ك"],
  ["qu", "كو"],
  ["ee", "ي"],
  ["ie", "ي"],
  ["eo", "يو"],
  ["oo", "و"],
  ["ou", "و"],
  ["aa", "ا"],
  ["ay", "اي"],
  ["ey", "ي"],
];

/**
 * Unstressed cross-language vowel-shift synonyms that map to canonical keys
 * in NAME_DICTIONARY without bloating the core dictionary with duplicate spellings.
 */
const ROOT_SYNONYMS: Record<string, string> = {
  muhamad: "muhammed",
  mohamed: "muhammed",
  mohamad: "muhammed",
  yusef: "yusuf",
  ahmad: "ahmet",
  omar: "omer",
  umar: "omer",
  usman: "osman",
  osman: "osman",
  aisha: "ayse",
  fatima: "fatma",
  hadica: "hatice",
  amina: "emine",
  zainab: "zeynep",
  ebrahim: "ibrahim",
  ismael: "ismail",
  mariam: "meryem",
  hajar: "hacer",
  hagar: "hacer",
  halid: "halit",
  haled: "halit",
  zaid: "zeyd",
  zain: "zeyn",
  lukman: "lokman",
  zakariya: "zekeriya",
  ayub: "eyyup",
  salman: "selman",
  karim: "kerim",
  rashid: "resit",
  rukaya: "rukiye",
  nadia: "nadiye",
  salma: "selma",
  sulaiman: "suleyman",
  husain: "huseyin",
  marva: "merve",
  bushra: "busra",
  sumaya: "sumeyye",
  safiya: "safiye",
  asiya: "asiye",
  zahra: "zehra",
  laila: "leyla",
  hanah: "hana",
};

/**
 * Ambiguous Arabic letter substitution groups for 1-click user override
 * without needing an Arabic keyboard.
 */
export const AMBIGUOUS_LETTER_GROUPS: Record<string, readonly string[]> = {
  س: ["س", "ص", "ث"],
  ص: ["ص", "س", "ث"],
  ث: ["ث", "س", "ص"],
  ت: ["ت", "ط"],
  ط: ["ط", "ت"],
  ه: ["ه", "ح", "خ"],
  ح: ["ح", "ه", "خ"],
  خ: ["خ", "ح", "ه"],
  ز: ["ز", "ذ", "ض", "ظ"],
  ذ: ["ذ", "ز", "ض", "ظ", "د"],
  ض: ["ض", "ز", "ذ", "ظ", "د"],
  ظ: ["ظ", "ز", "ذ", "ض"],
  د: ["د", "ض", "ذ"],
  ك: ["ك", "ق", "گ", "ڭ"],
  ق: ["ق", "ك"],
  گ: ["گ", "غ", "ك"],
  غ: ["غ", "گ"],
  ڭ: ["ڭ", "ن", "ك"],
  ن: ["ن", "ڭ"],
  ج: ["ج", "چ", "ژ"],
  چ: ["چ", "ج", "ژ"],
  ژ: ["ژ", "ج", "چ"],
  ا: ["ا", "ع", "ه"],
  ع: ["ع", "ا", "ه"],
};

export function normalizeTurkishKey(input: string): string {
  return input
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/[^a-z\s]/g, "")
    .replace(/\s+/g, " ");
}

export function canonicalizeVariantKey(basicKey: string): string {
  return basicKey
    .replace(/([aei])h$/g, "$1")
    .replace(/ph/g, "f")
    .replace(/kh/g, "h")
    .replace(/gh/g, "g")
    .replace(/dh/g, "z")
    .replace(/th/g, "s")
    .replace(/q/g, "k")
    .replace(/w/g, "v")
    .replace(/j/g, "c")
    .replace(/oo|ou/g, "u")
    .replace(/ee|ie/g, "i")
    .replace(/aye|ay|ei|ey/g, "ai")
    .replace(/(.)\1+/g, "$1")
    .replace(/t$/, "d")
    .replace(/p$/, "b");
}

const CANONICAL_DICTIONARY = new Map<string, string>();
for (const [key, arabic] of Object.entries(NAME_DICTIONARY)) {
  const canonical = canonicalizeVariantKey(key);
  if (!CANONICAL_DICTIONARY.has(canonical)) {
    CANONICAL_DICTIONARY.set(canonical, arabic);
  }
}

function lookupCuratedName(word: string): string | null {
  const basic = normalizeTurkishKey(word);
  if (!basic) return null;

  if (NAME_DICTIONARY[basic]) {
    return NAME_DICTIONARY[basic];
  }

  const canonical = canonicalizeVariantKey(basic);
  const synonymTarget = ROOT_SYNONYMS[canonical] ?? ROOT_SYNONYMS[basic];
  if (synonymTarget && NAME_DICTIONARY[synonymTarget]) {
    return NAME_DICTIONARY[synonymTarget];
  }

  return CANONICAL_DICTIONARY.get(canonical) ?? null;
}

function resolveWordLang(word: string, uiLang: TransliterationLang): TransliterationLang {
  if (HAS_TURKISH_SPECIFIC_REGEX.test(word)) return "tr";
  if (HAS_ENGLISH_HINT_REGEX.test(word)) return "en";
  return uiLang;
}

function findNearestTurkishVowel(word: string, index: number): string | null {
  const nextChar = word[index + 1];
  const isCoda = !nextChar || !TR_ALL_VOWELS.has(nextChar);
  if (isCoda) {
    for (let j = index - 1; j >= 0; j--) {
      if (TR_ALL_VOWELS.has(word[j])) return word[j];
    }
  }
  for (let j = index + 1; j < word.length; j++) {
    if (TR_ALL_VOWELS.has(word[j])) return word[j];
  }
  for (let j = index - 1; j >= 0; j--) {
    if (TR_ALL_VOWELS.has(word[j])) return word[j];
  }
  return null;
}

function transliterateTurkishWord(word: string): string {
  const lower = word
    .toLocaleLowerCase("tr-TR")
    .replace(/[^a-zçğıöşüqwx]/g, "")
    .replace(/([bcçdfgğhjklmnprsştvyzqwx])\1+/g, "$1")
    .replace(/aa+/g, "a");

  if (!lower) return "ا";

  let result = "";
  for (let i = 0; i < lower.length; i++) {
    const ch = lower[i];

    if (i === 0) {
      if (ch === "a" || ch === "e") {
        result += "ا";
        continue;
      }
      if (ch === "ı" || ch === "i") {
        result += "اي";
        continue;
      }
      if (ch === "o" || ch === "ö" || ch === "u" || ch === "ü") {
        result += "او";
        continue;
      }
    }

    if (ch === "k") {
      const nearestVowel = findNearestTurkishVowel(lower, i);
      result += nearestVowel && TR_BACK_VOWELS.has(nearestVowel) ? "ق" : "ك";
      continue;
    }

    if (ch === "t") {
      const next = lower[i + 1];
      result += next && TR_BACK_VOWELS.has(next) ? "ط" : "ت";
      continue;
    }

    if (i === lower.length - 1 && ch === "e") {
      result += "ه";
      continue;
    }

    if (i > 0 && i < lower.length - 1 && ch === "e") {
      continue;
    }

    result += LATIN_TO_OTTOMAN_TR[ch] ?? "";
  }

  return result || "ا";
}

function transliterateEnglishWord(word: string): string {
  const lower = word
    .toLowerCase()
    .replace(/[^a-z]/g, "")
    .replace(/([bcdfghjklmnpqrstvwxz])\1+/g, "$1");

  if (!lower) return "ا";

  let result = "";
  let i = 0;

  while (i < lower.length) {
    // Handle initial vowels first
    if (i === 0) {
      const first = lower[0];
      if (first === "a" || first === "e") {
        // Check if starts with ee/ea/ey/ay
        if (lower.startsWith("ee") || lower.startsWith("ea")) {
          result += "اي";
          i += 2;
          continue;
        }
        result += "ا";
        i += 1;
        continue;
      }
      if (first === "i") {
        result += "اي";
        i += 1;
        continue;
      }
      if (first === "o" || first === "u") {
        if (lower.startsWith("oo") || lower.startsWith("ou")) {
          result += "او";
          i += 2;
          continue;
        }
        result += "او";
        i += 1;
        continue;
      }
    }

    // Word-initial silent clusters: kn -> ن (Knox), wr -> ر (Wren)
    if (i === 0 && lower.startsWith("kn")) {
      result += "ن";
      i += 2;
      continue;
    }
    if (i === 0 && lower.startsWith("wr")) {
      result += "ر";
      i += 2;
      continue;
    }

    // Final French/Spanish `-que` -> ك (Monique -> مونيك, Dominique -> دومينيك, Enrique -> انريك)
    if (lower.startsWith("que", i) && i + 3 === lower.length) {
      result += "ك";
      i += 3;
      continue;
    }

    // French `eau` -> و (Beau -> بو) and English `geo` -> جو (George -> جورج, Georgia -> جورجيا)
    if (lower.startsWith("eau", i)) {
      result += "و";
      i += 3;
      continue;
    }

    if (lower.startsWith("geo", i)) {
      result += "جو";
      i += 3;
      continue;
    }

    // Special contextual clusters: `gu` before e/i -> گ, `ea` final vs medial, `oe` final -> وي
    if (lower.startsWith("gu", i) && (lower[i + 2] === "e" || lower[i + 2] === "i")) {
      result += "گ";
      i += 2;
      continue;
    }

    if (lower.startsWith("ea", i)) {
      result += i + 2 === lower.length ? "يا" : "ي";
      i += 2;
      continue;
    }

    if (lower.startsWith("oe", i) && i + 2 === lower.length) {
      result += "وي";
      i += 2;
      continue;
    }

    // Contextual `ch`: Greek `chr/chl` -> ك, French-origin `charl/cher/chan/chey/chelle` -> ش, else چ
    if (lower.startsWith("ch", i)) {
      if (lower[i + 2] === "r" || lower[i + 2] === "l") {
        result += "ك";
      } else if (
        lower.startsWith("charl", i) ||
        lower.startsWith("cher", i) ||
        lower.startsWith("chan", i) ||
        lower.startsWith("chey", i) ||
        lower.startsWith("chel", i)
      ) {
        result += "ش";
      } else {
        result += "چ";
      }
      i += 2;
      continue;
    }

    // Contextual `th`: hard /t/ in Thomas, Theresa, Catherine, Esther -> ت; otherwise /θ/ -> ث
    if (lower.startsWith("th", i)) {
      const isHardT =
        (i === 0 && (lower.startsWith("tho") || lower.startsWith("ther"))) ||
        lower.startsWith("ther", i) ||
        lower.startsWith("thrin", i);
      result += isHardT ? "ت" : "ث";
      i += 2;
      continue;
    }

    // Greedy digraph table
    let matchedDigraph = false;
    for (const [pattern, arabic] of EN_DIGRAPHS) {
      if (lower.startsWith(pattern, i)) {
        result += arabic;
        i += pattern.length;
        matchedDigraph = true;
        break;
      }
    }
    if (matchedDigraph) continue;

    const ch = lower[i];
    const next = lower[i + 1];

    // English magic-e long `a` (e.g. Kate -> كيت, James -> جيمز, Jane -> جين, Grace -> گريس)
    if (
      ch === "a" &&
      next &&
      EN_MAGIC_E_CONSONANTS.has(next) &&
      lower[i + 2] === "e" &&
      (i + 3 === lower.length || (i + 4 === lower.length && lower[i + 3] === "s"))
    ) {
      result += "ي";
      i += 1;
      continue;
    }

    // Voiced `s` before final silent `e` after a vowel (e.g. Rose -> روز, Louise -> لويز, Elise -> اليز)
    if (
      ch === "s" &&
      i > 0 &&
      i + 2 === lower.length &&
      lower[i + 1] === "e" &&
      /[aeiouy]/.test(lower[i - 1])
    ) {
      result += "ز";
      i += 2;
      continue;
    }

    // Voiced final `s` after voiced consonant (+ optional silent `e`), e.g. James -> جيمز, Miles -> مايلز
    if (i === lower.length - 1 && ch === "s" && i >= 2) {
      const prevChar = lower[i - 1] === "e" ? lower[i - 2] : lower[i - 1];
      if (prevChar && EN_VOICED_BEFORE_FINAL_S.has(prevChar)) {
        result += "ز";
        i += 1;
        continue;
      }
    }

    // Silent trailing e in English (e.g. Luke, Kate, Grace, Alice)
    if (i === lower.length - 1 && ch === "e" && lower.length > 2) {
      i += 1;
      continue;
    }

    // Contextual c: before e/i/y -> س, else ك
    if (ch === "c") {
      result += next === "e" || next === "i" || next === "y" ? "س" : "ك";
      i += 1;
      continue;
    }

    // Contextual g: before e/i/y -> ج, else گ
    if (ch === "g") {
      result += next === "e" || next === "i" || next === "y" ? "ج" : "گ";
      i += 1;
      continue;
    }

    result += LATIN_TO_ARABIC_EN[ch] ?? "";
    i += 1;
  }

  return result || "ا";
}

export function transliterateToOttoman(
  input: string,
  lang: TransliterationLang = "tr"
): { arabic: string; isCurated: boolean } {
  const trimmed = input.trim();
  if (!trimmed) return { arabic: "", isCurated: false };
  if (HAS_ARABIC_REGEX.test(trimmed)) return { arabic: trimmed, isCurated: true };

  const words = trimmed.split(/\s+/).filter(Boolean);
  let allCurated = true;

  const arabicWords = words.map((word) => {
    const curated = lookupCuratedName(word);
    if (curated) return curated;
    allCurated = false;
    const wordLang = resolveWordLang(word, lang);
    return wordLang === "en" ? transliterateEnglishWord(word) : transliterateTurkishWord(word);
  });

  return { arabic: arabicWords.join(" "), isCurated: allCurated };
}
