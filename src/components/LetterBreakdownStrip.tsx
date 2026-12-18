"use client";

import { useState } from "react";
import {
  ARABIC_CHAR_NORMALIZATION,
  EBCED_ALPHABET,
  OTTOMAN_EXTENSIONS,
} from "@/src/data/ebcedAlphabet";
import type { LetterBreakdown } from "@/src/lib/ebcedEngine";
import { useLanguage } from "@/src/lib/i18n";
import { AMBIGUOUS_LETTER_GROUPS } from "@/src/lib/ottomanTransliteration";
import { analysisStyles } from "./analysisStyles";
import { ELEMENT_BADGE_STYLES } from "./ebcedStyles";

interface LetterBreakdownStripProps {
  title: string;
  arabic: string;
  total: number;
  letters: LetterBreakdown[];
  onReplaceLetter?: (sourceIndex: number, newChar: string) => void;
}

const LETTER_INFO = new Map<string, { name: string; value: number }>([
  ...EBCED_ALPHABET.map((item) => [item.letter, { name: item.name, value: item.value }] as const),
  ...Object.entries(OTTOMAN_EXTENSIONS).map(
    ([char, item]) => [char, { name: item.name, value: item.value }] as const
  ),
]);

function getLetterAlternatives(char: string): readonly string[] | null {
  const normalized = ARABIC_CHAR_NORMALIZATION[char] ?? char;
  return AMBIGUOUS_LETTER_GROUPS[normalized] ?? AMBIGUOUS_LETTER_GROUPS[char] ?? null;
}

export function LetterBreakdownStrip({
  title,
  arabic,
  total,
  letters,
  onReplaceLetter,
}: LetterBreakdownStripProps) {
  const { lang, t } = useLanguage();
  const [selection, setSelection] = useState<{ arabic: string; idx: number } | null>(null);
  const selectedIdx = selection && selection.arabic === arabic ? selection.idx : null;

  const setSelectedIdx = (idx: number | null) => {
    setSelection(idx === null ? null : { arabic, idx });
  };

  if (!letters.length) return null;

  const activeItem =
    selectedIdx !== null && selectedIdx < letters.length ? letters[selectedIdx] : null;
  const activeAlternatives = activeItem ? getLetterAlternatives(activeItem.char) : null;

  return (
    <div className={analysisStyles.breakdownBox}>
      <div className={analysisStyles.breakdownHeader}>
        <div className={analysisStyles.breakdownTitleWrap}>
          <span className={analysisStyles.breakdownTitle}>{title}</span>
          <span className={analysisStyles.breakdownArabic} dir="rtl">
            {arabic}
          </span>
        </div>
        <span className={analysisStyles.breakdownTotal}>
          {t.analysis.totalLabel}: {total}
        </span>
      </div>

      {onReplaceLetter && (
        <p className="mb-3 text-[11px] text-[#9AA6BE]">
          {lang === "tr"
            ? "Benzer sesli harfleri (س/ص, ت/ط, ه/ح, ك/ق, ا/ع vb.) tek tıkla değiştirmek için harf kutusuna tıklayın."
            : "Click any highlighted letter tile to swap similar Arabic equivalents (س/ص, ت/ط, ه/ح, ك/ق, ا/ع) in one click."}
        </p>
      )}

      <div className={analysisStyles.letterGrid} dir="rtl">
        {letters.map((item, idx) => {
          const style = ELEMENT_BADGE_STYLES[item.element];
          const alternatives = onReplaceLetter ? getLetterAlternatives(item.char) : null;
          const isSelected = selectedIdx === idx;

          if (alternatives && onReplaceLetter) {
            return (
              <button
                key={`${item.char}-${idx}`}
                type="button"
                dir="ltr"
                onClick={() => setSelectedIdx(isSelected ? null : idx)}
                aria-expanded={isSelected}
                aria-label={`${item.name} (${item.char})`}
                className={`${analysisStyles.letterCard} ${style.border} relative cursor-pointer transition hover:border-[#D4AF37]/70 hover:bg-[#121a2e] ${
                  isSelected ? "ring-1 ring-[#D4AF37] bg-[#121a2e]" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#D4AF37]/70"
                />
                <span className={analysisStyles.letterChar}>{item.char}</span>
                <span className={analysisStyles.letterName}>{item.name}</span>
                <span className={analysisStyles.letterValue}>{item.value}</span>
                <span className={`${analysisStyles.letterElementBadge} ${style.badge}`}>
                  {t.elements[item.element].short}
                </span>
              </button>
            );
          }

          return (
            <div key={`${item.char}-${idx}`} dir="ltr" className={`${analysisStyles.letterCard} ${style.border}`}>
              <span className={analysisStyles.letterChar}>{item.char}</span>
              <span className={analysisStyles.letterName}>{item.name}</span>
              <span className={analysisStyles.letterValue}>{item.value}</span>
              <span className={`${analysisStyles.letterElementBadge} ${style.badge}`}>
                {t.elements[item.element].short}
              </span>
            </div>
          );
        })}
      </div>

      {activeItem && activeAlternatives && onReplaceLetter && (
        <div
          role="region"
          aria-label={lang === "tr" ? "Alternatif harf seçimi" : "Alternative letter picker"}
          className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D4AF37]/30 bg-[#0b1120] px-3.5 py-2.5"
        >
          <span className="text-xs text-[#D8DFEE]">
            {lang === "tr" ? (
              <>
                <span className="font-arabic text-base text-[#F3D98B]">{activeItem.char}</span> yerine
                alternatif seç:
              </>
            ) : (
              <>
                Replace <span className="font-arabic text-base text-[#F3D98B]">{activeItem.char}</span>{" "}
                with:
              </>
            )}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {activeAlternatives.map((altChar) => {
              const info = LETTER_INFO.get(altChar);
              const isCurrent =
                (ARABIC_CHAR_NORMALIZATION[activeItem.char] ?? activeItem.char) === altChar;
              return (
                <button
                  key={altChar}
                  type="button"
                  onClick={() => {
                    onReplaceLetter(activeItem.sourceIndex, altChar);
                    setSelectedIdx(null);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition ${
                    isCurrent
                      ? "border-[#D4AF37]/70 bg-[#D4AF37]/20 text-[#F3D98B]"
                      : "border-white/10 bg-white/5 text-[#F4EFE6] hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10"
                  }`}
                >
                  <span className="font-arabic text-base leading-none">{altChar}</span>
                  {info && (
                    <span className="text-[11px] text-[#9AA6BE]">
                      {info.name} · {info.value}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
