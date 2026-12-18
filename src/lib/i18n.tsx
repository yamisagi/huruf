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
const GEO_COOKIE_KEY = "huruf-geo-lang";
const DEFAULT_LANGUAGE: Language = "tr";

const listeners = new Set<() => void>();
let inMemoryLanguage: Language | null = null;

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

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${name}=`;
  for (const rawPart of document.cookie.split(";")) {
    const part = rawPart.trim();
    if (part.startsWith(prefix)) {
      try {
        return decodeURIComponent(part.slice(prefix.length));
      } catch {
        return part.slice(prefix.length);
      }
    }
  }
  return null;
}

function getSnapshot(): Language {
  if (inMemoryLanguage) {
    return inMemoryLanguage;
  }

  // 1. User's explicit choice in localStorage takes precedence
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "tr" || stored === "en") {
      return stored;
    }
  } catch {
    // Ignore storage read errors in restricted browsing contexts
  }

  // 2. Geo-detected cookie set by proxy.ts
  const geoCookie = readCookie(GEO_COOKIE_KEY);
  if (geoCookie === "tr" || geoCookie === "en") {
    return geoCookie;
  }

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
