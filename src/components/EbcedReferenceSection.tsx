"use client";

import { useState } from "react";
import { BookMarked, Feather, Scale } from "lucide-react";
import { EBCED_ALPHABET, type ElementType } from "@/src/data/ebcedAlphabet";
import { useLanguage } from "@/src/lib/i18n";
import { ELEMENT_BADGE_STYLES, ebcedStyles } from "./ebcedStyles";
import { referenceStyles } from "./referenceStyles";

type FilterOption = "all" | ElementType;

const FILTER_KEYS: readonly FilterOption[] = ["all", "ates", "hava", "su", "toprak"];

export function EbcedReferenceSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<FilterOption>("all");

  const visibleLetters =
    filter === "all"
      ? EBCED_ALPHABET
      : EBCED_ALPHABET.filter((item) => item.element === filter);

  return (
    <section id="referans-tablo" className={`${ebcedStyles.container} ${referenceStyles.section}`}>
      <div className={`${ebcedStyles.card} ${referenceStyles.tableCard}`}>
        <div className={referenceStyles.tableHeader}>
          <div>
            <h2 className={ebcedStyles.sectionTitle}>{t.reference.tableTitle}</h2>
            <p className={referenceStyles.tableSubtitle}>{t.reference.tableSubtitle}</p>
          </div>
          <div className={referenceStyles.filterRow}>
            {FILTER_KEYS.map((key) => {
              const label =
                key === "all" ? t.reference.allFilterLabel : t.elements[key].filterLabel;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`${referenceStyles.filterButtonBase} ${
                    filter === key
                      ? referenceStyles.filterButtonActive
                      : referenceStyles.filterButtonIdle
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={referenceStyles.letterGrid}>
          {visibleLetters.map((item) => {
            const style = ELEMENT_BADGE_STYLES[item.element];
            return (
              <div key={item.order} className={`${referenceStyles.letterCard} ${style.border}`}>
                <span className={referenceStyles.letterGroup}>{item.group}</span>
                <span className={referenceStyles.letterGlyph}>{item.letter}</span>
                <span className={referenceStyles.letterName}>{item.name}</span>
                <span className={referenceStyles.letterValue}>{item.value}</span>
                <span className={`${referenceStyles.letterBadge} ${style.badge}`}>
                  {t.elements[item.element].short}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={referenceStyles.infoGrid}>
        <div className={`${ebcedStyles.card} ${referenceStyles.infoCard}`}>
          <div className={referenceStyles.infoHeadingRow}>
            <Feather className="h-5 w-5" aria-hidden="true" />
            <h3 className={referenceStyles.infoHeading}>{t.reference.chronogramTitle}</h3>
          </div>
          <p className={referenceStyles.infoBody}>
            {t.reference.chronogramBeforeYear}
            <strong>{t.reference.chronogramYear}</strong>
            {t.reference.chronogramBetween}
            <span className={referenceStyles.infoHighlight}>{t.reference.chronogramWord}</span> (
            <span className={referenceStyles.infoArabic} dir="rtl">
              عبرت
            </span>
            ){t.reference.chronogramAfterWord}
          </p>
          <div className={referenceStyles.formulaBox}>
            ع (70) + ب (2) + ر (200) + ت (400) ={" "}
            <strong className="text-[#F3D98B]">{t.reference.chronogramResultLabel}</strong>
          </div>
        </div>

        <div className={`${ebcedStyles.card} ${referenceStyles.infoCard}`}>
          <div className={referenceStyles.infoHeadingRow}>
            <BookMarked className="h-5 w-5" aria-hidden="true" />
            <h3 className={referenceStyles.infoHeading}>{t.reference.bibliographyTitle}</h3>
          </div>
          <ul className={referenceStyles.bibList}>
            <li>
              • <strong className={referenceStyles.bibStrong}>{t.reference.bib1Strong}</strong>
              {t.reference.bib1Body}
            </li>
            <li>
              • <strong className={referenceStyles.bibStrong}>{t.reference.bib2Strong}</strong>
              {t.reference.bib2Body}
            </li>
            <li>
              • <strong className={referenceStyles.bibStrong}>{t.reference.bib3Strong}</strong>
              {t.reference.bib3Body}
            </li>
          </ul>
        </div>
      </div>

      <div className={referenceStyles.disclaimer}>
        <Scale className={referenceStyles.disclaimerIcon} aria-hidden="true" />
        <p>
          <strong className={referenceStyles.disclaimerStrong}>{t.reference.disclaimerStrong}</strong>
          {t.reference.disclaimerBody}
        </p>
      </div>
    </section>
  );
}
