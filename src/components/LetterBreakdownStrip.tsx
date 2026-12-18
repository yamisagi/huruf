import type { LetterBreakdown } from "@/src/lib/ebcedEngine";
import { analysisStyles } from "./analysisStyles";
import { ELEMENT_BADGE_STYLES } from "./ebcedStyles";

interface LetterBreakdownStripProps {
  title: string;
  arabic: string;
  total: number;
  letters: LetterBreakdown[];
}

export function LetterBreakdownStrip({
  title,
  arabic,
  total,
  letters,
}: LetterBreakdownStripProps) {
  if (!letters.length) return null;

  return (
    <div className={analysisStyles.breakdownBox}>
      <div className={analysisStyles.breakdownHeader}>
        <div className={analysisStyles.breakdownTitleWrap}>
          <span className={analysisStyles.breakdownTitle}>{title}</span>
          <span className={analysisStyles.breakdownArabic} dir="rtl">
            {arabic}
          </span>
        </div>
        <span className={analysisStyles.breakdownTotal}>Toplam: {total}</span>
      </div>

      <div className={analysisStyles.letterGrid} dir="rtl">
        {letters.map((item, idx) => {
          const style = ELEMENT_BADGE_STYLES[item.element];
          return (
            <div key={`${item.char}-${idx}`} dir="ltr" className={`${analysisStyles.letterCard} ${style.border}`}>
              <span className={analysisStyles.letterChar}>{item.char}</span>
              <span className={analysisStyles.letterName}>{item.name}</span>
              <span className={analysisStyles.letterValue}>{item.value}</span>
              <span className={`${analysisStyles.letterElementBadge} ${style.badge}`}>
                {style.label.split(" ")[0]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
