"use client";

import { useLanguage } from "@/src/lib/i18n";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#D4AF37]/15 py-6 text-center text-xs text-[#7E8AA3]">
      {t.footer.text}
    </footer>
  );
}
