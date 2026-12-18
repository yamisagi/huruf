"use client";

import { useMemo, useState } from "react";
import {
  analyzePerson,
  compareTwoNames,
  type CompatibilityResult,
  type PersonAnalysisResult,
} from "@/src/lib/ebcedEngine";
import { useLanguage } from "@/src/lib/i18n";

export type WorkspaceTab = "analysis" | "compatibility";

export function useEbcedAnalysis() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("analysis");
  const [personName, setPersonName] = useState("Ahmet");
  const [motherName, setMotherName] = useState("Fatma");
  const [customArabic, setCustomArabic] = useState("");

  const [nameA, setNameA] = useState("Yusuf");
  const [nameB, setNameB] = useState("Zeynep");

  const analysisResult: PersonAnalysisResult | null = useMemo(() => {
    if (!personName.trim() && !customArabic.trim()) return null;
    return analyzePerson(personName, motherName, customArabic, lang);
  }, [personName, motherName, customArabic, lang]);

  const compatibilityResult: CompatibilityResult | null = useMemo(() => {
    if (!nameA.trim() || !nameB.trim()) return null;
    return compareTwoNames(nameA, nameB, lang);
  }, [nameA, nameB, lang]);

  const handlePersonNameChange = (name: string) => {
    setPersonName(name);
    setCustomArabic("");
  };

  const applyInspirationName = (name: string) => {
    setActiveTab("analysis");
    setPersonName(name);
    setCustomArabic("");
  };

  return {
    activeTab,
    setActiveTab,
    personName,
    setPersonName: handlePersonNameChange,
    motherName,
    setMotherName,
    customArabic,
    setCustomArabic,
    nameA,
    setNameA,
    nameB,
    setNameB,
    analysisResult,
    compatibilityResult,
    applyInspirationName,
  };
}
