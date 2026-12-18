"use client";

import { motion } from "motion/react";
import { CheckCircle2, Info, Sparkles } from "lucide-react";
import type { PersonAnalysisResult } from "@/src/lib/ebcedEngine";
import { analysisStyles } from "./analysisStyles";
import { ELEMENT_BADGE_STYLES } from "./ebcedStyles";
import { ElementBalanceCard } from "./ElementBalanceCard";
import { EsmaResonanceCard } from "./EsmaResonanceCard";
import { LetterBreakdownStrip } from "./LetterBreakdownStrip";

interface AnalysisResultPanelProps {
  result: PersonAnalysisResult | null;
}

export function AnalysisResultPanel({ result }: AnalysisResultPanelProps) {
  if (!result) {
    return (
      <div className={analysisStyles.emptyState}>
        Analiz görmek için yukarıya bir isim yazın veya örneklerden birini seçin.
      </div>
    );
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
            <span className={analysisStyles.summaryEyebrow}>Osmanlıca İmlâ</span>
            {result.person.isCurated ? (
              <span className={analysisStyles.curatedBadge}>
                <CheckCircle2 className="h-3 w-3" /> Sözlükten Doğrulanmış İmlâ
              </span>
            ) : (
              <span className={analysisStyles.phoneticBadge}>
                <Info className="h-3 w-3" /> Fonetik Kural Çevirisi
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
              {result.motherName ? ` (Anne: ${result.motherName})` : ""}
            </span>
          </div>
        </div>

        <div className={analysisStyles.scoreBox}>
          <div className={analysisStyles.scoreTopRow}>
            <span className={analysisStyles.scoreLabel}>Ebced-i Kebîr</span>
            <Sparkles className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
          </div>
          <div className={analysisStyles.scoreValue}>{result.combinedTotal}</div>
          <div className={analysisStyles.signRow}>
            <span className={analysisStyles.signLabel}>Ebced-i Sağîr:</span>
            <span className={`${analysisStyles.signBadge} ${elementStyle.badge}`}>
              {result.ebcedSagir} · {result.letterCount} Harf
            </span>
          </div>
        </div>
      </div>

      <div className={analysisStyles.signNote}>
        <strong className="text-[#F3D98B]">
          Hüsn-i İsim &amp; Ahlâkî Tefekkür — {result.wisdomNote.title} ({result.wisdomNote.moralTheme}):
        </strong>{" "}
        {result.wisdomNote.reflection}{" "}
        <span className={analysisStyles.signModuloHint}>
          (Ebced-i Sağîr: {result.ebcedSagir} · İsimlerin gerçek değeri güzel manâ ve güzel ahlâk temennisindedir.)
        </span>
      </div>

      <LetterBreakdownStrip
        title="Kişi Adı Harf Dökümü"
        arabic={result.person.arabic}
        total={result.person.total}
        letters={result.person.letters}
      />
      {result.mother && (
        <LetterBreakdownStrip
          title="Anne Adı Harf Dökümü"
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
