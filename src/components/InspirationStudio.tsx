"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Check, RefreshCw, Scale, Shuffle, Sparkles, X } from "lucide-react";
import type { ElementType } from "@/src/data/ebcedAlphabet";
import {
  detectNameGender,
  findWeakestElement,
  getBalancingSecondNameSuggestions,
  getEnrichedInspirations,
  STARTER_FIRST_NAMES_BY_LANG,
  type BalancerGenderFilter,
  type EnrichedNameInspiration,
  type InspirationCategory,
} from "@/src/data/nameInspirations";
import { analyzePerson } from "@/src/lib/ebcedEngine";
import { useLanguage } from "@/src/lib/i18n";
import { ELEMENT_BADGE_STYLES } from "./ebcedStyles";

export type StudioMode = "inspiration" | "balancer";
type CategoryFilter = "all" | Extract<InspirationCategory, "double" | "literary">;
type ElementFilter = "all" | ElementType;

interface InspirationStudioProps {
  mode: StudioMode;
  personName: string;
  onModeChange: (mode: StudioMode) => void;
  onClose: () => void;
  onSelectName: (name: string) => void;
}

const ELEMENT_ORDER: readonly ElementType[] = ["ates", "hava", "su", "toprak"];
const MAX_VISIBLE_CARDS = 6;

const studioStyles = {
  panel:
    "mb-6 rounded-xl border border-[#D4AF37]/30 bg-[#070B14]/85 p-4 sm:p-5 shadow-[0_14px_34px_rgba(0,0,0,0.4)]",
  header:
    "flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/15 pb-3.5 mb-4",
  modeTabs:
    "inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-[#D4AF37]/20 bg-[#0D1322] p-1",
  modeButton:
    "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer text-[#9AA6BE] hover:text-[#F4EFE6] aria-pressed:bg-[#121A2E] aria-pressed:text-[#F3D98B] aria-pressed:border aria-pressed:border-[#D4AF37]/30",
  closeButton:
    "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0D1322] text-[#9AA6BE] transition hover:border-[#D4AF37]/40 hover:text-[#F3D98B] cursor-pointer",
  controlsRow:
    "flex flex-wrap items-center justify-between gap-2.5 mb-3.5",
  filterGroup: "flex flex-wrap items-center gap-1.5",
  filterPill:
    "rounded-full border border-[#D4AF37]/20 bg-[#0D1322] px-3 py-1 text-xs font-medium text-[#9AA6BE] transition hover:border-[#D4AF37]/50 hover:text-[#F4EFE6] aria-pressed:border-[#F3D98B]/60 aria-pressed:bg-[#121A2E] aria-pressed:text-[#F3D98B] cursor-pointer",
  shuffleButton:
    "inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#121A2E] px-3.5 py-1 text-xs font-medium text-[#F3D98B] transition hover:border-[#F3D98B] hover:bg-[#18233D] cursor-pointer",
  cardsGrid: "grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3",
  card:
    "group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0D1322]/90 p-3.5 text-left transition hover:border-[#D4AF37]/55 hover:bg-[#121A2E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D98B]",
  cardActive:
    "border-[#F3D98B]/70 bg-[#121A2E] shadow-[0_0_20px_rgba(212,175,55,0.12)]",
  cardTop: "flex items-start justify-between gap-2",
  cardName: "font-display text-base font-semibold text-[#F4EFE6] group-hover:text-[#F3D98B]",
  cardArabic: "font-arabic text-lg leading-none text-[#F3D98B]",
  cardMeaning: "mt-1.5 text-xs leading-relaxed text-[#9AA6BE]",
  cardFooter: "mt-3 flex items-center justify-between gap-2 border-t border-white/5 pt-2 text-[11px]",
  ebcedBadge: "font-medium text-[#E5DEC9]",
  elementBadge: "rounded-full border px-2 py-0.5 text-[10px] font-medium",
  emptyBox:
    "rounded-xl border border-dashed border-[#D4AF37]/25 bg-[#0D1322]/50 p-5 text-center text-xs text-[#9AA6BE]",
  balancerIntro: "text-xs leading-relaxed text-[#9AA6BE] mb-3",
  starterRow: "flex flex-wrap items-center gap-1.5 mb-4",
  starterLabel: "text-xs font-medium text-[#E5DEC9] mr-1",
  starterChip:
    "rounded-full border border-[#D4AF37]/20 bg-[#0D1322] px-2.5 py-1 text-xs text-[#E5DEC9] transition hover:border-[#F3D98B]/60 hover:text-[#F3D98B] aria-pressed:border-[#F3D98B] aria-pressed:bg-[#121A2E] aria-pressed:text-[#F3D98B] cursor-pointer",
  statusStrip:
    "mb-3.5 flex flex-col gap-3 rounded-xl border border-[#D4AF37]/20 bg-[#0D1322]/85 p-3.5 sm:flex-row sm:items-center sm:justify-between",
  statusLeft: "space-y-1",
  statusTitleRow: "flex flex-wrap items-center gap-2",
  statusName: "font-display text-base font-semibold text-[#F4EFE6]",
  statusArabic: "font-arabic text-lg text-[#F3D98B]",
  statusWeakRow: "flex flex-wrap items-center gap-1.5 text-xs text-[#9AA6BE]",
  miniBarsRow: "flex flex-wrap items-center gap-1.5",
  miniElementPill:
    "rounded-md border border-white/10 bg-[#070B14]/80 px-2 py-1 text-[11px] text-[#9AA6BE]",
  miniElementWeak:
    "border-[#D4AF37]/45 bg-[#121A2E] text-[#F3D98B]",
  suggestionCard:
    "flex flex-col justify-between rounded-xl border border-[#D4AF37]/20 bg-[#0D1322]/90 p-3.5",
  suggestionCombined: "font-display text-base font-semibold text-[#F4EFE6]",
  suggestionHighlight: "text-[#F3D98B]",
  applyButton:
    "inline-flex items-center justify-center gap-1 rounded-lg border border-[#D4AF37]/45 bg-[#121A2E] px-2.5 py-1 text-xs font-medium text-[#F3D98B] transition hover:border-[#F3D98B] hover:bg-[#18233D] cursor-pointer",
  applyButtonActive:
    "border-emerald-400/50 bg-emerald-500/15 text-emerald-300",
} as const;

function permuteDeterministically(
  items: readonly EnrichedNameInspiration[],
  seed: number
): EnrichedNameInspiration[] {
  if (seed === 0 || items.length <= 1) return [...items];
  const copy = [...items];
  let state = (seed * 1103515245 + 12345) >>> 0;
  for (let i = copy.length - 1; i > 0; i--) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

export function InspirationStudio({
  mode,
  personName,
  onModeChange,
  onClose,
  onSelectName,
}: InspirationStudioProps) {
  const { lang, t } = useLanguage();
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [elementFilter, setElementFilter] = useState<ElementFilter>("all");
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [balanceOffset, setBalanceOffset] = useState(0);
  const [genderFilter, setGenderFilter] = useState<BalancerGenderFilter>("auto");

  const enrichedInspirations = useMemo(() => getEnrichedInspirations(lang), [lang]);

  const filteredInspirations = useMemo(() => {
    const filtered = enrichedInspirations.filter((item) => {
      const categoryOk =
        categoryFilter === "all" || item.category === categoryFilter;
      const elementOk =
        elementFilter === "all" || item.dominantElement === elementFilter;
      return categoryOk && elementOk;
    });
    return permuteDeterministically(filtered, shuffleSeed).slice(0, MAX_VISIBLE_CARDS);
  }, [enrichedInspirations, categoryFilter, elementFilter, shuffleSeed]);

  const normalizedPerson = personName.trim().toLocaleLowerCase("tr-TR");
  const firstWord = personName.trim().split(/\s+/)[0] ?? "";

  const balancerState = useMemo(() => {
    if (!firstWord) return null;
    const firstAnalysis = analyzePerson(firstWord, "", "", lang);
    if (firstAnalysis.letterCount === 0) return null;
    const weakestElement = findWeakestElement(firstWord, lang);
    const detectedGender = detectNameGender(firstWord);
    const suggestions = getBalancingSecondNameSuggestions(
      firstWord,
      lang,
      3,
      balanceOffset,
      genderFilter
    );
    return {
      firstAnalysis,
      weakestElement,
      detectedGender,
      suggestions,
    };
  }, [firstWord, lang, balanceOffset, genderFilter]);

  return (
    <motion.div
      id="inspiration-studio-panel"
      role="region"
      aria-label={t.studio.panelLabel}
      initial={{ opacity: 0, y: -8, height: 0 }}
      animate={{ opacity: 1, y: 0, height: "auto" }}
      exit={{ opacity: 0, y: -8, height: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={`${studioStyles.panel} overflow-hidden`}
    >
      <div className={studioStyles.header}>
        <div className={studioStyles.modeTabs} role="group" aria-label={t.studio.panelLabel}>
          <button
            type="button"
            aria-pressed={mode === "inspiration"}
            onClick={() => onModeChange("inspiration")}
            className={studioStyles.modeButton}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            {t.studio.modeInspiration}
          </button>
          <button
            type="button"
            aria-pressed={mode === "balancer"}
            onClick={() => onModeChange("balancer")}
            className={studioStyles.modeButton}
          >
            <Scale className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            {t.studio.modeBalancer}
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.studio.closeLabel}
          className={studioStyles.closeButton}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {mode === "inspiration" ? (
        <div>
          <div className={studioStyles.controlsRow}>
            <div className="flex flex-wrap items-center gap-2">
              <div className={studioStyles.filterGroup}>
                <button
                  type="button"
                  aria-pressed={categoryFilter === "all"}
                  onClick={() => setCategoryFilter("all")}
                  className={studioStyles.filterPill}
                >
                  {t.studio.filterAll}
                </button>
                <button
                  type="button"
                  aria-pressed={categoryFilter === "double"}
                  onClick={() => setCategoryFilter("double")}
                  className={studioStyles.filterPill}
                >
                  {t.studio.filterDouble}
                </button>
                <button
                  type="button"
                  aria-pressed={categoryFilter === "literary"}
                  onClick={() => setCategoryFilter("literary")}
                  className={studioStyles.filterPill}
                >
                  {t.studio.filterLiterary}
                </button>
              </div>

              <span className="hidden h-4 w-px bg-[#D4AF37]/20 sm:inline-block" aria-hidden="true" />

              <div className={studioStyles.filterGroup}>
                <button
                  type="button"
                  aria-pressed={elementFilter === "all"}
                  onClick={() => setElementFilter("all")}
                  className={studioStyles.filterPill}
                >
                  {t.studio.elementAll}
                </button>
                {ELEMENT_ORDER.map((el) => (
                  <button
                    key={el}
                    type="button"
                    aria-pressed={elementFilter === el}
                    onClick={() => setElementFilter(el)}
                    className={studioStyles.filterPill}
                  >
                    {t.elements[el].short}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShuffleSeed((s) => s + 1)}
              className={studioStyles.shuffleButton}
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              {t.studio.shuffleButton}
            </button>
          </div>

          {filteredInspirations.length === 0 ? (
            <div className={studioStyles.emptyBox}>{t.studio.noMatches}</div>
          ) : (
            <div className={studioStyles.cardsGrid}>
              {filteredInspirations.map((item) => {
                const isSelected =
                  item.name.toLocaleLowerCase("tr-TR") === normalizedPerson;
                const elStyle = ELEMENT_BADGE_STYLES[item.dominantElement];
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => onSelectName(item.name)}
                    aria-pressed={isSelected}
                    className={`${studioStyles.card} ${
                      isSelected ? studioStyles.cardActive : ""
                    }`}
                  >
                    <div>
                      <div className={studioStyles.cardTop}>
                        <span className={studioStyles.cardName}>{item.name}</span>
                        <span className={studioStyles.cardArabic} dir="rtl">
                          {item.arabic}
                        </span>
                      </div>
                      <p className={studioStyles.cardMeaning}>{item.meaning[lang]}</p>
                    </div>

                    <div className={studioStyles.cardFooter}>
                      <span className={studioStyles.ebcedBadge}>
                        {t.studio.ebcedPrefix} {item.ebcedTotal}
                      </span>
                      <span className={`${studioStyles.elementBadge} ${elStyle.badge}`}>
                        {t.elements[item.dominantElement].short}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div>
          <p className={studioStyles.balancerIntro}>{t.studio.balancerIntro}</p>

          <div className={studioStyles.starterRow}>
            <span className={studioStyles.starterLabel}>{t.studio.starterLabel}</span>
            {STARTER_FIRST_NAMES_BY_LANG[lang].map((starter) => {
              const isCurrentFirst =
                firstWord.toLocaleLowerCase("tr-TR") ===
                starter.toLocaleLowerCase("tr-TR");
              return (
                <button
                  key={starter}
                  type="button"
                  aria-pressed={isCurrentFirst}
                  onClick={() => {
                    setBalanceOffset(0);
                    onSelectName(starter);
                  }}
                  className={studioStyles.starterChip}
                >
                  {starter}
                </button>
              );
            })}
          </div>

          <div className={studioStyles.starterRow}>
            <span className={studioStyles.starterLabel}>
              {lang === "tr" ? "Öneri uyumu:" : "Name filter:"}
            </span>
            {(
              [
                {
                  key: "auto",
                  label:
                    lang === "tr"
                      ? `Otomatik${
                          balancerState?.detectedGender === "male"
                            ? " (Erkek)"
                            : balancerState?.detectedGender === "female"
                              ? " (Kız)"
                              : ""
                        }`
                      : `Auto${
                          balancerState?.detectedGender === "male"
                            ? " (Boy)"
                            : balancerState?.detectedGender === "female"
                              ? " (Girl)"
                              : ""
                        }`,
                },
                { key: "male", label: lang === "tr" ? "Erkek" : "Boy" },
                { key: "female", label: lang === "tr" ? "Kız" : "Girl" },
                { key: "all", label: lang === "tr" ? "Tümü" : "All" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                aria-pressed={genderFilter === opt.key}
                onClick={() => {
                  setGenderFilter(opt.key);
                  setBalanceOffset(0);
                }}
                className={studioStyles.filterPill}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {!balancerState ? (
            <div className={studioStyles.emptyBox}>{t.studio.emptyBalancerHint}</div>
          ) : (
            <>
              <div className={studioStyles.statusStrip}>
                <div className={studioStyles.statusLeft}>
                  <div className={studioStyles.statusTitleRow}>
                    <span className="text-xs text-[#9AA6BE]">{t.studio.currentFirstLabel}</span>
                    <span className={studioStyles.statusName}>{firstWord}</span>
                    <span className={studioStyles.statusArabic} dir="rtl">
                      {balancerState.firstAnalysis.person.arabic}
                    </span>
                  </div>
                  <div className={studioStyles.statusWeakRow}>
                    <span>{t.studio.weakestElementLabel}</span>
                    <span
                      className={`${studioStyles.elementBadge} ${
                        ELEMENT_BADGE_STYLES[balancerState.weakestElement].badge
                      }`}
                    >
                      {t.elements[balancerState.weakestElement].badge} ·{" "}
                      {t.elements.formatPercent(
                        balancerState.firstAnalysis.elementPercentages[
                          balancerState.weakestElement
                        ]
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className={studioStyles.miniBarsRow}>
                    {ELEMENT_ORDER.map((el) => {
                      const pct = balancerState.firstAnalysis.elementPercentages[el];
                      const isWeakest = el === balancerState.weakestElement;
                      return (
                        <span
                          key={el}
                          className={`${studioStyles.miniElementPill} ${
                            isWeakest ? studioStyles.miniElementWeak : ""
                          }`}
                        >
                          {t.elements[el].short} {t.elements.formatPercent(pct)}
                        </span>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setBalanceOffset((prev) => prev + 3)}
                    className={studioStyles.shuffleButton}
                  >
                    <RefreshCw className="h-3 w-3" aria-hidden="true" />
                    {t.studio.shuffleSuggestionsButton}
                  </button>
                </div>
              </div>

              <div className={studioStyles.cardsGrid}>
                {balancerState.suggestions.map((item) => {
                  const isApplied =
                    normalizedPerson === item.combinedName.toLocaleLowerCase("tr-TR");
                  const targetStyle = ELEMENT_BADGE_STYLES[item.targetElement];
                  return (
                    <div
                      key={item.combinedName}
                      className={`${studioStyles.suggestionCard} ${
                        isApplied ? studioStyles.cardActive : ""
                      }`}
                    >
                      <div>
                        <div className={studioStyles.cardTop}>
                          <span className={studioStyles.suggestionCombined}>
                            {item.firstName}{" "}
                            <span className={studioStyles.suggestionHighlight}>
                              {item.secondName}
                            </span>
                          </span>
                          <span className={studioStyles.cardArabic} dir="rtl">
                            {item.secondArabic}
                          </span>
                        </div>
                        <p className={studioStyles.cardMeaning}>{item.secondMeaning}</p>
                      </div>

                      <div className={studioStyles.cardFooter}>
                        <div className="flex items-center gap-1.5">
                          <span className={studioStyles.ebcedBadge}>
                            {t.studio.combinedEbcedPrefix} {item.combinedTotal}
                          </span>
                          <span
                            className={`${studioStyles.elementBadge} ${targetStyle.badge}`}
                          >
                            +{t.elements[item.targetElement].short}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectName(item.combinedName)}
                          aria-pressed={isApplied}
                          className={`${studioStyles.applyButton} ${
                            isApplied ? studioStyles.applyButtonActive : ""
                          }`}
                        >
                          {isApplied && <Check className="h-3 w-3" aria-hidden="true" />}
                          {isApplied ? t.studio.appliedBadge : t.studio.applyButton}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}
    </motion.div>
  );
}
