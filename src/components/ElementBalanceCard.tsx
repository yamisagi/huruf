"use client";

import { motion } from "motion/react";
import type { ElementType } from "@/src/data/ebcedAlphabet";
import type { ElementProfile } from "@/src/data/elementsAndSigns";
import { useLanguage } from "@/src/lib/i18n";
import { analysisStyles } from "./analysisStyles";
import { ELEMENT_BADGE_STYLES, ebcedStyles } from "./ebcedStyles";

interface ElementBalanceCardProps {
  dominantElement: ElementProfile;
  percentages: Record<ElementType, number>;
}

const ELEMENT_ORDER: ElementType[] = ["ates", "hava", "su", "toprak"];

export function ElementBalanceCard({ dominantElement, percentages }: ElementBalanceCardProps) {
  const { t } = useLanguage();
  const domStyle = ELEMENT_BADGE_STYLES[dominantElement.key];

  return (
    <div className={ebcedStyles.subCard}>
      <div className={analysisStyles.elementHeader}>
        <div>
          <h3 className={analysisStyles.elementTitle}>{t.elements.sectionTitle}</h3>
          <p className={analysisStyles.elementSubtitle}>
            {t.elements.dominantLabel}{" "}
            <span className={analysisStyles.elementDominant}>
              {dominantElement.name} ({dominantElement.classicalName})
            </span>{" "}
            — {dominantElement.temperament}
          </p>
        </div>
        <span className={`${analysisStyles.elementBadge} ${domStyle.badge}`}>
          {t.elements[dominantElement.key].badge}
        </span>
      </div>

      <div className={analysisStyles.elementGrid}>
        {ELEMENT_ORDER.map((key) => {
          const pct = percentages[key];
          const style = ELEMENT_BADGE_STYLES[key];
          return (
            <div key={key} className={analysisStyles.elementItem}>
              <div className={analysisStyles.elementItemTop}>
                <span className={analysisStyles.elementItemName}>{t.elements[key].short}</span>
                <span className={analysisStyles.elementItemPct}>{t.elements.formatPercent(pct)}</span>
              </div>
              <div className={analysisStyles.elementTrack}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className={`${analysisStyles.elementBar} ${style.bar}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className={analysisStyles.elementCopyStack}>
        <p>
          <strong className="text-[#F3D98B]">{t.elements.summaryLabel}</strong>{" "}
          {dominantElement.summary} {dominantElement.lifeImpact}
        </p>
        <p>
          <strong className="text-[#F3D98B]">{t.elements.lifeImpactLabel}</strong>{" "}
          {dominantElement.careerAndRelations}
        </p>
        <p className={analysisStyles.elementAdviceBox}>
          <strong className="text-[#F3D98B]">{t.elements.balancingAdviceLabel}</strong>{" "}
          {dominantElement.balancingAdvice}
        </p>
      </div>
    </div>
  );
}
