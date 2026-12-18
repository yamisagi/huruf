"use client";

import { HeartHandshake } from "lucide-react";
import type { CompatibilityResult } from "@/src/lib/ebcedEngine";
import { useLanguage } from "@/src/lib/i18n";
import { compatibilityStyles } from "./compatibilityStyles";
import { ELEMENT_BADGE_STYLES, ebcedStyles } from "./ebcedStyles";

interface CompatibilityPanelProps {
  nameA: string;
  nameB: string;
  onNameAChange: (val: string) => void;
  onNameBChange: (val: string) => void;
  result: CompatibilityResult | null;
}

export function CompatibilityPanel({
  nameA,
  nameB,
  onNameAChange,
  onNameBChange,
  result,
}: CompatibilityPanelProps) {
  const { t } = useLanguage();

  return (
    <div className={compatibilityStyles.wrapper}>
      <form
        onSubmit={(e) => e.preventDefault()}
        aria-labelledby="compat-form-heading"
        className={compatibilityStyles.formGrid}
      >
        <h2 id="compat-form-heading" className="sr-only">
          {t.compatibility.headingSr}
        </h2>
        <p className="sm:col-span-2 text-xs leading-relaxed text-[#9AA6BE]">
          {t.compatibility.guidanceBeforeTab}
          <span className="text-[#F3D98B]">{t.compatibility.guidanceTabName}</span>
          {t.compatibility.guidanceAfterTab}
        </p>
        <div>
          <label htmlFor="compat-name-a" className={ebcedStyles.label}>
            {t.compatibility.firstNameLabel}
          </label>
          <input
            id="compat-name-a"
            name="nameA"
            type="text"
            required
            autoCorrect="off"
            spellCheck={false}
            value={nameA}
            onChange={(e) => onNameAChange(e.target.value)}
            placeholder={t.compatibility.firstNamePlaceholder}
            className={ebcedStyles.input}
          />
        </div>
        <div>
          <label htmlFor="compat-name-b" className={ebcedStyles.label}>
            {t.compatibility.secondNameLabel}
          </label>
          <input
            id="compat-name-b"
            name="nameB"
            type="text"
            required
            autoCorrect="off"
            spellCheck={false}
            value={nameB}
            onChange={(e) => onNameBChange(e.target.value)}
            placeholder={t.compatibility.secondNamePlaceholder}
            className={ebcedStyles.input}
          />
        </div>
      </form>

      {result ? (
        <div className={compatibilityStyles.resultStack} aria-live="polite">
          <div className={compatibilityStyles.resultGrid}>
            <div className={ebcedStyles.subCard}>
              <span className={compatibilityStyles.nameLabel}>{result.analysisA.personName}</span>
              <div className={compatibilityStyles.arabicText} dir="rtl">
                {result.analysisA.person.arabic}
              </div>
              <div className={compatibilityStyles.metaRow}>
                <span className={compatibilityStyles.ebcedText}>
                  {t.compatibility.ebcedPrefix} {result.analysisA.combinedTotal}
                </span>
                <span
                  className={`${compatibilityStyles.elementPill} ${
                    ELEMENT_BADGE_STYLES[result.analysisA.dominantElement.key].badge
                  }`}
                >
                  {result.analysisA.dominantElement.name}
                </span>
              </div>
            </div>

            <div className={compatibilityStyles.harmonyCard}>
              <HeartHandshake className={compatibilityStyles.harmonyIcon} aria-hidden="true" />
              <div className={compatibilityStyles.harmonyScore}>
                {t.compatibility.formatScore(result.harmonyScore)}
              </div>
              <div className={compatibilityStyles.harmonyTier}>{result.harmonyTier}</div>
              <div className={compatibilityStyles.harmonySign}>
                {t.compatibility.combinedPrefix} {result.combinedTotal} ({t.compatibility.sagirPrefix}{" "}
                {result.combinedEbcedSagir})
              </div>
            </div>

            <div className={ebcedStyles.subCard}>
              <span className={compatibilityStyles.nameLabel}>{result.analysisB.personName}</span>
              <div className={compatibilityStyles.arabicText} dir="rtl">
                {result.analysisB.person.arabic}
              </div>
              <div className={compatibilityStyles.metaRow}>
                <span className={compatibilityStyles.ebcedText}>
                  {t.compatibility.ebcedPrefix} {result.analysisB.combinedTotal}
                </span>
                <span
                  className={`${compatibilityStyles.elementPill} ${
                    ELEMENT_BADGE_STYLES[result.analysisB.dominantElement.key].badge
                  }`}
                >
                  {result.analysisB.dominantElement.name}
                </span>
              </div>
            </div>
          </div>

          <div className={ebcedStyles.subCard}>
            <h3 className={compatibilityStyles.summaryTitle}>{t.compatibility.summaryTitle}</h3>
            <p className={compatibilityStyles.summaryBody}>{result.summary}</p>
          </div>
        </div>
      ) : (
        <div className={compatibilityStyles.emptyState}>{t.compatibility.emptyState}</div>
      )}
    </div>
  );
}
