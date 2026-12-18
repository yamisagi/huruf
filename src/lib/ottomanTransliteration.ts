import { NAME_DICTIONARY } from "@/src/data/nameDictionary";

const HAS_ARABIC_REGEX = /[\u0600-\u06FF]/;

const LATIN_TO_OTTOMAN: Record<string, string> = {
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

export function normalizeTurkishKey(input: string): string {
  return input
    .trim()
    .toLocaleLowerCase("tr-TR")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/[^a-z\s]/g, "")
    .replace(/\s+/g, " ");
}

function transliterateWordFallback(word: string): string {
  const lower = word.toLocaleLowerCase("tr-TR").replace(/[^a-zçğıöşüqwx]/g, "");
  let result = "";
  for (let i = 0; i < lower.length; i++) {
    const ch = lower[i];
    if (i > 0 && ch === lower[i - 1]) continue;
    if (i === lower.length - 1 && ch === "e") {
      result += "ه";
      continue;
    }
    if (i > 0 && i < lower.length - 1 && (ch === "e" || ch === "a")) {
      if (ch === "a") result += "ا";
      continue;
    }
    result += LATIN_TO_OTTOMAN[ch] ?? "";
  }
  return result || "ا";
}

export function transliterateToOttoman(input: string): { arabic: string; isCurated: boolean } {
  const trimmed = input.trim();
  if (!trimmed) return { arabic: "", isCurated: false };
  if (HAS_ARABIC_REGEX.test(trimmed)) return { arabic: trimmed, isCurated: true };

  const words = trimmed.split(/\s+/).filter(Boolean);
  let allCurated = true;
  const arabicWords = words.map((word) => {
    const key = normalizeTurkishKey(word);
    if (NAME_DICTIONARY[key]) return NAME_DICTIONARY[key];
    allCurated = false;
    return transliterateWordFallback(word);
  });

  return { arabic: arabicWords.join(" "), isCurated: allCurated };
}
