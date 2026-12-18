import {
  ARABIC_CHAR_NORMALIZATION,
  EBCED_ALPHABET,
  OTTOMAN_EXTENSIONS,
  type ElementType,
} from "@/src/data/ebcedAlphabet";
import {
  CLASSICAL_WISDOM_NOTES,
  ELEMENT_PROFILES,
  type ClassicalWisdomNote,
  type ElementProfile,
} from "@/src/data/elementsAndSigns";
import { ESMAUL_HUSNA, type EsmaEntry } from "@/src/data/esmaulHusna";
import { transliterateToOttoman } from "./ottomanTransliteration";

export interface LetterBreakdown {
  char: string;
  name: string;
  value: number;
  element: ElementType;
}

export interface TextEbcedBreakdown {
  arabic: string;
  isCurated: boolean;
  letters: LetterBreakdown[];
  total: number;
  elementCounts: Record<ElementType, number>;
}

export interface PersonAnalysisResult {
  personName: string;
  motherName: string;
  person: TextEbcedBreakdown;
  mother: TextEbcedBreakdown | null;
  combinedTotal: number;
  ebcedSagir: number;
  letterCount: number;
  dominantElement: ElementProfile;
  wisdomNote: ClassicalWisdomNote;
  elementPercentages: Record<ElementType, number>;
  nearestEsmas: EsmaEntry[];
}

export interface CompatibilityResult {
  analysisA: PersonAnalysisResult;
  analysisB: PersonAnalysisResult;
  combinedTotal: number;
  combinedEbcedSagir: number;
  harmonyScore: number;
  harmonyTier: string;
  summary: string;
}

const LETTER_LOOKUP = new Map(EBCED_ALPHABET.map((item) => [item.letter, item]));
const ARABIC_DIACRITICS_REGEX = /[\u064B-\u065F\u0670\u0640]/g;

export function analyzeArabicLetters(arabic: string): TextEbcedBreakdown {
  const cleaned = arabic.replace(ARABIC_DIACRITICS_REGEX, "");
  const letters: LetterBreakdown[] = [];
  const elementCounts: Record<ElementType, number> = { ates: 0, hava: 0, su: 0, toprak: 0 };
  let total = 0;

  for (const rawChar of cleaned) {
    if (/\s/.test(rawChar)) continue;
    const normalized = ARABIC_CHAR_NORMALIZATION[rawChar] ?? rawChar;
    const std = LETTER_LOOKUP.get(normalized);
    if (std) {
      letters.push({ char: rawChar, name: std.name, value: std.value, element: std.element });
      total += std.value;
      elementCounts[std.element] += 1;
      continue;
    }
    const ext = OTTOMAN_EXTENSIONS[normalized];
    if (ext) {
      letters.push({ char: rawChar, name: ext.name, value: ext.value, element: ext.element });
      total += ext.value;
      elementCounts[ext.element] += 1;
    }
  }

  return { arabic, isCurated: true, letters, total, elementCounts };
}

export function computeEbcedSagir(total: number): number {
  if (total <= 0) return 0;
  let value = Math.abs(Math.floor(total));
  while (value >= 10) {
    let sum = 0;
    while (value > 0) {
      sum += value % 10;
      value = Math.floor(value / 10);
    }
    value = sum;
  }
  return value;
}

export function analyzePerson(
  personName: string,
  motherName = "",
  customArabic = ""
): PersonAnalysisResult {
  const personSource = customArabic.trim()
    ? { arabic: customArabic.trim(), isCurated: true }
    : transliterateToOttoman(personName);
  const person = { ...analyzeArabicLetters(personSource.arabic), isCurated: personSource.isCurated };

  const motherTrimmed = motherName.trim();
  let mother: TextEbcedBreakdown | null = null;
  if (motherTrimmed) {
    const motherSource = transliterateToOttoman(motherTrimmed);
    mother = { ...analyzeArabicLetters(motherSource.arabic), isCurated: motherSource.isCurated };
  }

  const combinedTotal = person.total + (mother?.total ?? 0);
  const combinedCounts: Record<ElementType, number> = {
    ates: person.elementCounts.ates + (mother?.elementCounts.ates ?? 0),
    hava: person.elementCounts.hava + (mother?.elementCounts.hava ?? 0),
    su: person.elementCounts.su + (mother?.elementCounts.su ?? 0),
    toprak: person.elementCounts.toprak + (mother?.elementCounts.toprak ?? 0),
  };

  const totalLetters = Math.max(
    1,
    combinedCounts.ates + combinedCounts.hava + combinedCounts.su + combinedCounts.toprak
  );
  const elementPercentages: Record<ElementType, number> = {
    ates: Math.round((combinedCounts.ates / totalLetters) * 100),
    hava: Math.round((combinedCounts.hava / totalLetters) * 100),
    su: Math.round((combinedCounts.su / totalLetters) * 100),
    toprak: Math.round((combinedCounts.toprak / totalLetters) * 100),
  };

  const dominantKey = (Object.keys(combinedCounts) as ElementType[]).reduce((a, b) =>
    combinedCounts[a] >= combinedCounts[b] ? a : b
  );
  const nearestEsmas = [...ESMAUL_HUSNA]
    .sort((a, b) => Math.abs(a.ebced - combinedTotal) - Math.abs(b.ebced - combinedTotal))
    .slice(0, 2);

  const letterCount = person.letters.length + (mother?.letters.length ?? 0);

  return {
    personName,
    motherName: motherTrimmed,
    person,
    mother,
    combinedTotal,
    ebcedSagir: computeEbcedSagir(combinedTotal),
    letterCount,
    dominantElement: ELEMENT_PROFILES[dominantKey],
    wisdomNote: CLASSICAL_WISDOM_NOTES[dominantKey],
    elementPercentages,
    nearestEsmas,
  };
}

export function compareTwoNames(nameA: string, nameB: string): CompatibilityResult {
  const analysisA = analyzePerson(nameA);
  const analysisB = analyzePerson(nameB);
  const combinedTotal = analysisA.combinedTotal + analysisB.combinedTotal;
  const combinedEbcedSagir = computeEbcedSagir(combinedTotal);

  const elA = analysisA.dominantElement.key;
  const elB = analysisB.dominantElement.key;
  const pair = [elA, elB].sort().join("-");

  let harmonyScore = 76;
  let harmonyTier = "Dengeleyici Uyum";
  let summary =
    "İki isim farklı mizaç yönlerini bir araya getirerek birbirinin kör noktalarını tamamlayan dengeli bir akış oluşturuyor.";

  if (elA === elB) {
    harmonyScore = 88;
    harmonyTier = "Güçlü Benzerlik";
    summary = `Her iki isimde de ${analysisA.dominantElement.turkishName} unsuru baskın. Ortak tempo ve benzer hayata bakış açısı sayesinde hızlı anlaşma potansiyeli taşır.`;
  } else if (pair === "ates-hava" || pair === "su-toprak") {
    harmonyScore = 92;
    harmonyTier = "Yüksek Uyum";
    summary =
      pair === "ates-hava"
        ? "Ateş ve Hava unsurlarının birlikteliği yüksek motivasyon, canlı iletişim ve ortak üretim enerjisi doğurur."
        : "Su ve Toprak unsurlarının birlikteliği derin güven, sadakat ve birbirini besleyen sakin bir güç oluşturur.";
  } else if (pair === "ates-su" || pair === "hava-toprak") {
    harmonyScore = 68;
    harmonyTier = "Dinamik ve Dönüştürücü";
    summary =
      "Farklı önceliklere sahip iki tabiat bir arada: biri hız ve yenilik isterken diğeri derinlik veya temkin arar; bilinçli iletişimle büyük olgunluk kazandırır.";
  }

  return {
    analysisA,
    analysisB,
    combinedTotal,
    combinedEbcedSagir,
    harmonyScore,
    harmonyTier,
    summary,
  };
}
