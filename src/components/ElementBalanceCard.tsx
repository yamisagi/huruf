"use client";

import { motion } from "motion/react";
import type { ElementType } from "@/src/data/ebcedAlphabet";
import type { ElementProfile } from "@/src/data/elementsAndSigns";
import { analysisStyles } from "./analysisStyles";
import { ELEMENT_BADGE_STYLES, ebcedStyles } from "./ebcedStyles";

interface ElementBalanceCardProps {
  dominantElement: ElementProfile;
  percentages: Record<ElementType, number>;
}

const ELEMENT_ORDER: ElementType[] = ["ates", "hava", "su", "toprak"];

export function ElementBalanceCard({ dominantElement, percentages }: ElementBalanceCardProps) {
  const domStyle = ELEMENT_BADGE_STYLES[dominantElement.key];

  return (
    <div className={ebcedStyles.subCard}>
      <div className={analysisStyles.elementHeader}>
        <div>
          <h3 className={analysisStyles.elementTitle}>Anâsır-ı Erbaa (Dört Unsur) Dengesi</h3>
          <p className={analysisStyles.elementSubtitle}>
            Baskın tabiat:{" "}
            <span className={analysisStyles.elementDominant}>
              {dominantElement.turkishName} ({dominantElement.classicalName})
            </span>{" "}
            — {dominantElement.temperament}
          </p>
        </div>
        <span className={`${analysisStyles.elementBadge} ${domStyle.badge}`}>{domStyle.label}</span>
      </div>

      <div className={analysisStyles.elementGrid}>
        {ELEMENT_ORDER.map((key) => {
          const pct = percentages[key];
          const style = ELEMENT_BADGE_STYLES[key];
          return (
            <div key={key} className={analysisStyles.elementItem}>
              <div className={analysisStyles.elementItemTop}>
                <span className={analysisStyles.elementItemName}>{style.label.split(" ")[0]}</span>
                <span className={analysisStyles.elementItemPct}>%{pct}</span>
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
          <strong className="text-[#F3D98B]">Mizaç Özeti:</strong> {dominantElement.summary}{" "}
          {dominantElement.lifeImpact}
        </p>
        <p>
          <strong className="text-[#F3D98B]">Hayat &amp; İlişki Yansıması:</strong>{" "}
          {dominantElement.careerAndRelations}
        </p>
        <p className={analysisStyles.elementAdviceBox}>
          <strong className="text-[#F3D98B]">Dengeleme Önerisi:</strong>{" "}
          {dominantElement.balancingAdvice}
        </p>
      </div>
    </div>
  );
}
