"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Eraser } from "lucide-react";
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
  const [showCustomArabic, setShowCustomArabic] = useState(false);

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      aria-labelledby="analyzer-form-heading"
      className={analysisStyles.form}
    >
      <h2 id="analyzer-form-heading" className="sr-only">
        İsim ve Anne Adı Ebced Formu
      </h2>

      <div className={analysisStyles.formGrid}>
        <div>
          <label htmlFor="person-name-input" className={ebcedStyles.label}>
            Kişi Adı <span className="text-[#F3D98B]" aria-hidden="true">*</span>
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
            placeholder="Örn. Ahmet, Zeynep veya Ahmet Emre"
            aria-describedby="person-name-hint"
            className={ebcedStyles.input}
          />
          <p id="person-name-hint" className={analysisStyles.fieldHint}>
            Birden fazla ad için arada boşluk bırakarak birlikte yazın. İsimler Osmanlıca imlâ sözlüğüyle otomatik eşleşir.
          </p>
        </div>

        <div>
          <label htmlFor="mother-name-input" className={ebcedStyles.label}>
            Anne Adı <span className={analysisStyles.optionalHint}>(İsteğe bağlı)</span>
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
            placeholder="Örn. Fatma, Ayşe"
            aria-describedby="mother-name-hint"
            className={ebcedStyles.input}
          />
          <p id="mother-name-hint" className={analysisStyles.fieldHint}>
            İsterseniz geleneksel ebced toplamına anne adını da dahil edebilirsiniz.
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
          {showCustomArabic ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          Osmanlıca / Arapça imlâyı elle düzenle
        </button>

        {showCustomArabic && (
          <div className={analysisStyles.disclosureBox}>
            <div className={analysisStyles.disclosureHeader}>
              <label htmlFor="custom-arabic-input" className={analysisStyles.disclosureLabel}>
                Özel Arapça / Osmanlıca Yazım (Kişi Adı yerine geçer)
              </label>
              {customArabic && (
                <button
                  type="button"
                  onClick={() => onCustomArabicChange("")}
                  className={analysisStyles.clearButton}
                >
                  <Eraser className="h-3 w-3" /> Temizle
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
              placeholder="Örn. محمد veya عبرت"
              className={`${ebcedStyles.input} ${analysisStyles.arabicInputExtra}`}
            />
          </div>
        )}
      </div>
    </form>
  );
}
