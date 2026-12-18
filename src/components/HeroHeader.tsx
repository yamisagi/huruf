"use client";

import { BookOpen, Sparkles } from "lucide-react";
import { useLanguage } from "@/src/lib/i18n";
import { ebcedStyles } from "./ebcedStyles";
import { heroStyles } from "./heroStyles";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function HeroHeader() {
  const { t } = useLanguage();

  return (
    <header className={heroStyles.header}>
      <div className={ebcedStyles.container}>
        <div className={heroStyles.topBar}>
          <LanguageSwitcher />
        </div>

        <div className={heroStyles.content}>
          <div className={heroStyles.emblem}>
            <svg viewBox="0 0 48 48" className={heroStyles.emblemIcon} fill="none" aria-hidden="true">
              <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
              <rect x="12" y="12" width="24" height="24" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.85" />
              <rect
                x="12"
                y="12"
                width="24"
                height="24"
                transform="rotate(45 24 24)"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeOpacity="0.85"
              />
              <circle cx="24" cy="24" r="3" fill="currentColor" />
            </svg>
          </div>

          <span className={heroStyles.eyebrow}>
            <Sparkles className={heroStyles.eyebrowIcon} aria-hidden="true" />
            {t.hero.eyebrow}
          </span>

          <h1 className={heroStyles.title}>{t.hero.title}</h1>

          <p className={heroStyles.subtitle}>{t.hero.subtitle}</p>

          <div className={heroStyles.actions}>
            <a href="#hesaplayici" className={ebcedStyles.primaryButton}>
              {t.hero.startAnalysis}
            </a>
            <a href="#referans-tablo" className={ebcedStyles.secondaryButton}>
              <BookOpen className={heroStyles.buttonIcon} aria-hidden="true" />
              {t.hero.referenceTable}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
