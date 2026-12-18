"use client";

import { useState } from "react";
import { BookMarked, Feather, Scale } from "lucide-react";
import { EBCED_ALPHABET, type ElementType } from "@/src/data/ebcedAlphabet";
import { ELEMENT_BADGE_STYLES, ebcedStyles } from "./ebcedStyles";
import { referenceStyles } from "./referenceStyles";

type FilterOption = "all" | ElementType;

const FILTER_OPTIONS: { key: FilterOption; label: string }[] = [
  { key: "all", label: "Tümü (28)" },
  { key: "ates", label: "Ateş (Nârî)" },
  { key: "hava", label: "Hava (Hevâî)" },
  { key: "su", label: "Su (Mâî)" },
  { key: "toprak", label: "Toprak (Hâkî)" },
];

export function EbcedReferenceSection() {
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
            <h2 className={ebcedStyles.sectionTitle}>28 Harf Asıl Ebced &amp; Dört Unsur Tablosu</h2>
            <p className={referenceStyles.tableSubtitle}>
              Klasik tertip (Ebced, Hevvez, Huttî, Kelemen, Sa‘fes, Karaşet, Sehaz, Dazığ)
            </p>
          </div>
          <div className={referenceStyles.filterRow}>
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setFilter(opt.key)}
                className={`${referenceStyles.filterButtonBase} ${
                  filter === opt.key
                    ? referenceStyles.filterButtonActive
                    : referenceStyles.filterButtonIdle
                }`}
              >
                {opt.label}
              </button>
            ))}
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
                  {style.label.split(" ")[0]}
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
            <h3 className={referenceStyles.infoHeading}>Edebiyatta Tarih Düşürme Örneği</h3>
          </div>
          <p className={referenceStyles.infoBody}>
            Divan edebiyatında önemli olayların hicrî yılı, harflerin ebced değerleriyle mısralara
            gizlenirdi. Mevlânâ Celâleddîn-i Rûmî&apos;nin vefat yılı olan{" "}
            <strong>Hicrî 672</strong> için{" "}
            <span className={referenceStyles.infoHighlight}>&ldquo;İbret&rdquo;</span> (
            <span className={referenceStyles.infoArabic} dir="rtl">
              عبرت
            </span>
            ) kelimesi tarih düşülmüştür:
          </p>
          <div className={referenceStyles.formulaBox}>
            ع (70) + ب (2) + ر (200) + ت (400) ={" "}
            <strong className="text-[#F3D98B]">672 (Hicrî Vefat Yılı)</strong>
          </div>
        </div>

        <div className={`${ebcedStyles.card} ${referenceStyles.infoCard}`}>
          <div className={referenceStyles.infoHeadingRow}>
            <BookMarked className="h-5 w-5" aria-hidden="true" />
            <h3 className={referenceStyles.infoHeading}>Güvenilir Kaynakça</h3>
          </div>
          <ul className={referenceStyles.bibList}>
            <li>
              • <strong className={referenceStyles.bibStrong}>TDV İslâm Ansiklopedisi:</strong>{" "}
              <em>&ldquo;Ebced&rdquo;</em>, <em>&ldquo;Cifir&rdquo;</em> ve{" "}
              <em>&ldquo;Tarih Düşürme&rdquo;</em> maddeleri.
            </li>
            <li>
              • <strong className={referenceStyles.bibStrong}>Prof. Dr. İsmail Yakıt:</strong>{" "}
              <em>Türk-İslâm Kültüründe Ebced Hesabı ve Tarih Düşürme</em> (Ötüken Neşriyat).
            </li>
            <li>
              • <strong className={referenceStyles.bibStrong}>İbn Haldûn:</strong>{" "}
              <em>Mukaddime</em> (Harflerin dört unsura dağılımı ve klasik sembolizm).
            </li>
          </ul>
        </div>
      </div>

      <div className={referenceStyles.disclaimer}>
        <Scale className={referenceStyles.disclaimerIcon} aria-hidden="true" />
        <p>
          <strong className={referenceStyles.disclaimerStrong}>Kültürel ve Metodolojik Not:</strong>{" "}
          Ebced hesabı ve Anâsır-ı Erbaa yorumları; İslâm-Osmanlı kültür tarihinin edebî,
          tasavvufî ve tarih düşürme geleneğinin bir parçasıdır. Fal, yıldızname veya gayb
          hükmü taşımaz; yalnızca kültürel ve edebî farkındalık amacıyla sunulmuştur.
        </p>
      </div>
    </section>
  );
}
