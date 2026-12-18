"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { translations, type TranslationDictionary } from "@/src/data/translations";

export type Language = "tr" | "en";

const STORAGE_KEY = "huruf-lang";
const GEO_SESSION_KEY = "huruf-geo-lang";
const DEFAULT_LANGUAGE: Language = "tr";

const listeners = new Set<() => void>();
let inMemoryLanguage: Language | null = null;
let geoLookupStarted = false;

function emitLanguageChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      listeners.delete(listener);
    };
  }

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      inMemoryLanguage = event.newValue === "tr" || event.newValue === "en" ? event.newValue : null;
      listener();
    }
  };

  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getManualLanguage(): Language | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "tr" || stored === "en") return stored;
  } catch {
    // Ignore storage read errors in restricted browsing contexts
  }
  return null;
}

function getGeoSessionLanguage(): Language | null {
  try {
    const cached = window.sessionStorage.getItem(GEO_SESSION_KEY);
    if (cached === "tr" || cached === "en") return cached;
  } catch {
    // Ignore storage read errors in restricted browsing contexts
  }
  return null;
}

function getSnapshot(): Language {
  if (inMemoryLanguage) {
    return inMemoryLanguage;
  }

  // 1. User's explicit choice in localStorage takes precedence
  const manual = getManualLanguage();
  if (manual) return manual;

  // 2. Cached client-side IP country detection result
  const geo = getGeoSessionLanguage();
  if (geo) return geo;

  // 3. Browser navigator language fallback
  if (typeof navigator !== "undefined" && navigator.language) {
    return navigator.language.toLowerCase().startsWith("tr") ? "tr" : "en";
  }

  return DEFAULT_LANGUAGE;
}

function getServerSnapshot(): Language {
  return DEFAULT_LANGUAGE;
}

interface LanguageContextValue {
  lang: Language;
  setLanguage: (nextLang: Language) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLanguage = useCallback((nextLang: Language) => {
    inMemoryLanguage = nextLang;
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
    emitLanguageChange();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Lightweight client-side IP country lookup for static hosting (GitHub Pages)
  useEffect(() => {
    if (geoLookupStarted) return;
    if (getManualLanguage() || getGeoSessionLanguage()) return;
    geoLookupStarted = true;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 2500);

    fetch("https://api.country.is/", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { country?: string } | null) => {
        if (!data?.country || getManualLanguage()) return;
        const detected: Language = data.country.toUpperCase() === "TR" ? "tr" : "en";
        try {
          window.sessionStorage.setItem(GEO_SESSION_KEY, detected);
        } catch {
          // Ignore storage write errors
        }
        if (detected !== getSnapshot()) {
          inMemoryLanguage = detected;
          emitLanguageChange();
        }
      })
      .catch(() => {
        // Silently fall back to navigator.language if offline or blocked
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLanguage,
      t: translations[lang],
    }),
    [lang, setLanguage]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
