"use client";

import { HeartHandshake } from "lucide-react";
import type { CompatibilityResult } from "@/src/lib/ebcedEngine";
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
  return (
    <div className={compatibilityStyles.wrapper}>
      <form
        onSubmit={(e) => e.preventDefault()}
        aria-labelledby="compat-form-heading"
        className={compatibilityStyles.formGrid}
      >
        <h2 id="compat-form-heading" className="sr-only">
          İki İsim Uyumu Formu
        </h2>
        <p className="sm:col-span-2 text-xs leading-relaxed text-[#9AA6BE]">
          Bu alan iki farklı kişinin isim uyumunu karşılaştırmak içindir. Tek bir kişiye iki isim koyacaksanız{" "}
          <span className="text-[#F3D98B]">İsim Analizi</span> sekmesindeki Kişi Adı alanına aralarında boşluk bırakarak birlikte yazın.
        </p>
        <div>
          <label htmlFor="compat-name-a" className={ebcedStyles.label}>
            Birinci İsim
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
            placeholder="Örn. Yusuf"
            className={ebcedStyles.input}
          />
        </div>
        <div>
          <label htmlFor="compat-name-b" className={ebcedStyles.label}>
            İkinci İsim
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
            placeholder="Örn. Zeynep"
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
                  Ebced: {result.analysisA.combinedTotal}
                </span>
                <span
                  className={`${compatibilityStyles.elementPill} ${
                    ELEMENT_BADGE_STYLES[result.analysisA.dominantElement.key].badge
                  }`}
                >
                  {result.analysisA.dominantElement.turkishName}
                </span>
              </div>
            </div>

            <div className={compatibilityStyles.harmonyCard}>
              <HeartHandshake className={compatibilityStyles.harmonyIcon} aria-hidden="true" />
              <div className={compatibilityStyles.harmonyScore}>%{result.harmonyScore}</div>
              <div className={compatibilityStyles.harmonyTier}>{result.harmonyTier}</div>
              <div className={compatibilityStyles.harmonySign}>
                Ortak Ebced: {result.combinedTotal} (Sağîr: {result.combinedEbcedSagir})
              </div>
            </div>

            <div className={ebcedStyles.subCard}>
              <span className={compatibilityStyles.nameLabel}>{result.analysisB.personName}</span>
              <div className={compatibilityStyles.arabicText} dir="rtl">
                {result.analysisB.person.arabic}
              </div>
              <div className={compatibilityStyles.metaRow}>
                <span className={compatibilityStyles.ebcedText}>
                  Ebced: {result.analysisB.combinedTotal}
                </span>
                <span
                  className={`${compatibilityStyles.elementPill} ${
                    ELEMENT_BADGE_STYLES[result.analysisB.dominantElement.key].badge
                  }`}
                >
                  {result.analysisB.dominantElement.turkishName}
                </span>
              </div>
            </div>
          </div>

          <div className={ebcedStyles.subCard}>
            <h3 className={compatibilityStyles.summaryTitle}>Unsur &amp; Mizaç Etkileşimi</h3>
            <p className={compatibilityStyles.summaryBody}>{result.summary}</p>
          </div>
        </div>
      ) : (
        <div className={compatibilityStyles.emptyState}>
          Uyum analizi için her iki isim alanını da doldurun.
        </div>
      )}
    </div>
  );
}
