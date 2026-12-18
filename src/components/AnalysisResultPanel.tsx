"use client";

import { motion } from "motion/react";
import { CheckCircle2, Info, Sparkles } from "lucide-react";
import type { PersonAnalysisResult } from "@/src/lib/ebcedEngine";
import { useLanguage } from "@/src/lib/i18n";
import { analysisStyles } from "./analysisStyles";
import { ELEMENT_BADGE_STYLES } from "./ebcedStyles";
import { ElementBalanceCard } from "./ElementBalanceCard";
import { EsmaResonanceCard } from "./EsmaResonanceCard";
import { LetterBreakdownStrip } from "./LetterBreakdownStrip";

interface AnalysisResultPanelProps {
  result: PersonAnalysisResult | null;
  onCustomArabicChange?: (val: string) => void;
}

export function AnalysisResultPanel({
  result,
  onCustomArabicChange,
}: AnalysisResultPanelProps) {
  const { t } = useLanguage();

  if (!result) {
    return <div className={analysisStyles.emptyState}>{t.analysis.emptyState}</div>;
  }

  const elementStyle = ELEMENT_BADGE_STYLES[result.dominantElement.key];

  return (
    <motion.div
      key={`${result.person.arabic}-${result.mother?.arabic ?? ""}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className={analysisStyles.resultStack}
      aria-live="polite"
    >
      <div className={analysisStyles.summaryCard}>
        <div className={analysisStyles.summaryLeft}>
          <div className={analysisStyles.summaryBadgeRow}>
            <span className={analysisStyles.summaryEyebrow}>{t.analysis.orthographyEyebrow}</span>
            {result.person.isCurated ? (
              <span className={analysisStyles.curatedBadge}>
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> {t.analysis.curatedBadge}
              </span>
            ) : (
              <span className={analysisStyles.phoneticBadge}>
                <Info className="h-3 w-3" aria-hidden="true" /> {t.analysis.phoneticBadge}
              </span>
            )}
          </div>

          <div className={analysisStyles.calligraphyRow}>
            <p className={analysisStyles.calligraphyText} dir="rtl">
              {result.person.arabic}
              {result.mother ? ` + ${result.mother.arabic}` : ""}
            </p>
            <span className={analysisStyles.personSubtext}>
              {result.personName}
              {result.motherName ? ` (${t.analysis.motherPrefix}: ${result.motherName})` : ""}
            </span>
          </div>
        </div>

        <div className={analysisStyles.scoreBox}>
          <div className={analysisStyles.scoreTopRow}>
            <span className={analysisStyles.scoreLabel}>{t.analysis.ebcedKebirLabel}</span>
            <Sparkles className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
          </div>
          <div className={analysisStyles.scoreValue}>{result.combinedTotal}</div>
          <div className={analysisStyles.signRow}>
            <span className={analysisStyles.signLabel}>{t.analysis.ebcedSagirLabel}</span>
            <span className={`${analysisStyles.signBadge} ${elementStyle.badge}`}>
              {result.ebcedSagir} · {result.letterCount} {t.analysis.letterCountUnit}
            </span>
          </div>
        </div>
      </div>

      <div className={analysisStyles.signNote}>
        <strong className="text-[#F3D98B]">
          {t.analysis.wisdomPrefix} — {result.wisdomNote.title} ({result.wisdomNote.moralTheme}):
        </strong>{" "}
        {result.wisdomNote.reflection}{" "}
        <span className={analysisStyles.signModuloHint}>
          ({t.analysis.ebcedSagirLabel} {result.ebcedSagir} · {t.analysis.moralReflectionHint})
        </span>
      </div>

      <LetterBreakdownStrip
        title={t.analysis.personBreakdownTitle}
        arabic={result.person.arabic}
        total={result.person.total}
        letters={result.person.letters}
        onReplaceLetter={
          onCustomArabicChange
            ? (sourceIndex, newChar) => {
                const cleaned = result.person.arabic.replace(/[\u064B-\u065F\u0670\u0640]/g, "");
                const chars = Array.from(cleaned);
                if (sourceIndex >= 0 && sourceIndex < chars.length) {
                  chars[sourceIndex] = newChar;
                  onCustomArabicChange(chars.join(""));
                }
              }
            : undefined
        }
      />
      {result.mother && (
        <LetterBreakdownStrip
          title={t.analysis.motherBreakdownTitle}
          arabic={result.mother.arabic}
          total={result.mother.total}
          letters={result.mother.letters}
        />
      )}

      <ElementBalanceCard
        dominantElement={result.dominantElement}
        percentages={result.elementPercentages}
      />
      <EsmaResonanceCard esmas={result.nearestEsmas} combinedTotal={result.combinedTotal} />
    </motion.div>
  );
}
