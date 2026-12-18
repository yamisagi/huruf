"use client";

import type { EsmaEntry } from "@/src/data/esmaulHusna";
import { useLanguage } from "@/src/lib/i18n";
import { analysisStyles } from "./analysisStyles";
import { ebcedStyles } from "./ebcedStyles";

interface EsmaResonanceCardProps {
  esmas: EsmaEntry[];
  combinedTotal: number;
}

export function EsmaResonanceCard({ esmas, combinedTotal }: EsmaResonanceCardProps) {
  const { t } = useLanguage();

  return (
    <div className={ebcedStyles.subCard}>
      <div className={analysisStyles.esmaHeader}>
        <h3 className={analysisStyles.elementTitle}>{t.esma.sectionTitle}</h3>
        <p className={analysisStyles.esmaSubtitle}>
          {t.esma.subtitlePrefix}
          {combinedTotal}
          {t.esma.subtitleSuffix}
        </p>
      </div>

      <div className={analysisStyles.esmaGrid}>
        {esmas.map((esma) => {
          const diff = Math.abs(esma.ebced - combinedTotal);
          return (
            <div key={esma.name} className={analysisStyles.esmaCard}>
              <div>
                <div className={analysisStyles.esmaTitleRow}>
                  <span className={analysisStyles.esmaName}>{esma.name}</span>
                  <span className={analysisStyles.esmaValuePill}>
                    {t.esma.valuePrefix} {esma.ebced}
                  </span>
                </div>
                <p className={analysisStyles.esmaMeaning}>{esma.meaning}</p>
                <p className={analysisStyles.esmaDiff}>
                  {diff === 0 ? t.esma.exactMatch : `${t.esma.diffPrefix} ${diff}`}
                </p>
              </div>
              <span className={analysisStyles.esmaArabic} dir="rtl">
                {esma.arabic}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
