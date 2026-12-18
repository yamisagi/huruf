"use client";

import { useLanguage, type Language } from "@/src/lib/i18n";

const LANGUAGES: readonly { code: Language; label: string }[] = [
  { code: "tr", label: "TR" },
  { code: "en", label: "EN" },
];

export function LanguageSwitcher() {
  const { lang, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.languageSwitcher.groupLabel}
      className="inline-flex items-center rounded-full border border-[#D4AF37]/30 bg-[#0d1322]/90 p-0.5 backdrop-blur-sm shadow-[0_4px_16px_rgba(0,0,0,0.35)]"
    >
      {LANGUAGES.map((item) => {
        const isActive = lang === item.code;
        const ariaLabel =
          item.code === "tr" ? t.languageSwitcher.switchToTr : t.languageSwitcher.switchToEn;

        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLanguage(item.code)}
            aria-pressed={isActive}
            aria-label={ariaLabel}
            className={`rounded-full px-3 py-1 text-xs font-semibold tracking-wider transition cursor-pointer ${
              isActive
                ? "border border-[#D4AF37]/50 bg-[#D4AF37]/20 text-[#F3D98B] shadow-[0_0_12px_rgba(212,175,55,0.18)]"
                : "border border-transparent text-[#F4EFE6]/70 hover:text-[#F4EFE6]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
