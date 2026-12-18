"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Eraser } from "lucide-react";
import { useLanguage } from "@/src/lib/i18n";
import { analysisStyles } from "./analysisStyles";
import { ebcedStyles } from "./ebcedStyles";

interface NameAnalyzerFormProps {
  personName: string;
  motherName: string;
  customArabic: string;
  onPersonNameChange: (val: string) => void;
  onMotherNameChange: (val: string) => void;
  onCustomArabicChange: (val: string) => void;
}

export function NameAnalyzerForm({
  personName,
  motherName,
  customArabic,
  onPersonNameChange,
  onMotherNameChange,
  onCustomArabicChange,
}: NameAnalyzerFormProps) {
  const { t } = useLanguage();
  const [showCustomArabic, setShowCustomArabic] = useState(false);

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      aria-labelledby="analyzer-form-heading"
      className={analysisStyles.form}
    >
      <h2 id="analyzer-form-heading" className="sr-only">
        {t.form.headingSr}
      </h2>

      <div className={analysisStyles.formGrid}>
        <div>
          <label htmlFor="person-name-input" className={ebcedStyles.label}>
            {t.form.personNameLabel} <span className="text-[#F3D98B]" aria-hidden="true">*</span>
          </label>
          <input
            id="person-name-input"
            name="personName"
            type="text"
            required
            autoCorrect="off"
            autoCapitalize="words"
            spellCheck={false}
            value={personName}
            onChange={(e) => onPersonNameChange(e.target.value)}
            placeholder={t.form.personNamePlaceholder}
            aria-describedby="person-name-hint"
            className={ebcedStyles.input}
          />
          <p id="person-name-hint" className={analysisStyles.fieldHint}>
            {t.form.personNameHint}
          </p>
        </div>

        <div>
          <label htmlFor="mother-name-input" className={ebcedStyles.label}>
            {t.form.motherNameLabel}{" "}
            <span className={analysisStyles.optionalHint}>{t.form.optionalHint}</span>
          </label>
          <input
            id="mother-name-input"
            name="motherName"
            type="text"
            autoCorrect="off"
            autoCapitalize="words"
            spellCheck={false}
            value={motherName}
            onChange={(e) => onMotherNameChange(e.target.value)}
            placeholder={t.form.motherNamePlaceholder}
            aria-describedby="mother-name-hint"
            className={ebcedStyles.input}
          />
          <p id="mother-name-hint" className={analysisStyles.fieldHint}>
            {t.form.motherNameHint}
          </p>
        </div>
      </div>

      <div className={analysisStyles.disclosureWrap}>
        <button
          type="button"
          onClick={() => setShowCustomArabic((prev) => !prev)}
          aria-expanded={showCustomArabic}
          className={analysisStyles.disclosureToggle}
        >
          {showCustomArabic ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {t.form.manualToggle}
        </button>

        {showCustomArabic && (
          <div className={analysisStyles.disclosureBox}>
            <div className={analysisStyles.disclosureHeader}>
              <label htmlFor="custom-arabic-input" className={analysisStyles.disclosureLabel}>
                {t.form.customArabicLabel}
              </label>
              {customArabic && (
                <button
                  type="button"
                  onClick={() => onCustomArabicChange("")}
                  className={analysisStyles.clearButton}
                >
                  <Eraser className="h-3 w-3" aria-hidden="true" /> {t.form.clearButton}
                </button>
              )}
            </div>
            <input
              id="custom-arabic-input"
              name="customArabic"
              type="text"
              dir="rtl"
              value={customArabic}
              onChange={(e) => onCustomArabicChange(e.target.value)}
              placeholder={t.form.customArabicPlaceholder}
              className={`${ebcedStyles.input} ${analysisStyles.arabicInputExtra}`}
            />
          </div>
        )}
      </div>
    </form>
  );
}
