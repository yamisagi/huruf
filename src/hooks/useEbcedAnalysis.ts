"use client";

import { useMemo, useState } from "react";
import {
  analyzePerson,
  compareTwoNames,
  type CompatibilityResult,
  type PersonAnalysisResult,
} from "@/src/lib/ebcedEngine";
import { useLanguage, type Language } from "@/src/lib/i18n";

export type WorkspaceTab = "analysis" | "compatibility";

const DEFAULT_NAMES: Record<
  Language,
  { person: string; mother: string; nameA: string; nameB: string }
> = {
  tr: {
    person: "Ahmet",
    mother: "Fatma",
    nameA: "Yusuf",
    nameB: "Zeynep",
  },
  en: {
    person: "Maya",
    mother: "Clara",
    nameA: "Noah",
    nameB: "Maya",
  },
};

export function useEbcedAnalysis() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("analysis");
  const [personNameOverride, setPersonNameOverride] = useState<string | null>(null);
  const [motherNameOverride, setMotherNameOverride] = useState<string | null>(null);
  const [customArabic, setCustomArabic] = useState("");

  const [nameAOverride, setNameAOverride] = useState<string | null>(null);
  const [nameBOverride, setNameBOverride] = useState<string | null>(null);

  const defaults = DEFAULT_NAMES[lang];
  const personName = personNameOverride ?? defaults.person;
  const motherName = motherNameOverride ?? defaults.mother;
  const nameA = nameAOverride ?? defaults.nameA;
  const nameB = nameBOverride ?? defaults.nameB;

  const analysisResult: PersonAnalysisResult | null = useMemo(() => {
    if (!personName.trim() && !customArabic.trim()) return null;
    return analyzePerson(personName, motherName, customArabic, lang);
  }, [personName, motherName, customArabic, lang]);

  const compatibilityResult: CompatibilityResult | null = useMemo(() => {
    if (!nameA.trim() || !nameB.trim()) return null;
    return compareTwoNames(nameA, nameB, lang);
  }, [nameA, nameB, lang]);

  const handlePersonNameChange = (name: string) => {
    setPersonNameOverride(name);
    setCustomArabic("");
  };

  const applyInspirationName = (name: string) => {
    setActiveTab("analysis");
    setPersonNameOverride(name);
    setCustomArabic("");
  };

  return {
    activeTab,
    setActiveTab,
    personName,
    setPersonName: handlePersonNameChange,
    motherName,
    setMotherName: setMotherNameOverride,
    customArabic,
    setCustomArabic,
    nameA,
    setNameA: setNameAOverride,
    nameB,
    setNameB: setNameBOverride,
    analysisResult,
    compatibilityResult,
    applyInspirationName,
  };
}
