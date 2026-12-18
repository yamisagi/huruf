"use client";

import { useMemo, useState } from "react";
import {
  analyzePerson,
  compareTwoNames,
  type CompatibilityResult,
  type PersonAnalysisResult,
} from "@/src/lib/ebcedEngine";

export type WorkspaceTab = "analysis" | "compatibility";

export interface NameInspiration {
  label: string;
  personName: string;
  motherName: string;
}

export const CLASSICAL_INSPIRATIONS: readonly NameInspiration[] = [
  { label: "Yunus Emre", personName: "Yunus Emre", motherName: "" },
  { label: "Zeynep Elif", personName: "Zeynep Elif", motherName: "Ayşe" },
  { label: "Ömer Faruk", personName: "Ömer Faruk", motherName: "Fatma" },
  { label: "Hatice Kübra", personName: "Hatice Kübra", motherName: "" },
  { label: "Mehmet Akif", personName: "Mehmet Akif", motherName: "" },
  { label: "Ahmet Emre", personName: "Ahmet Emre", motherName: "Fatma" },
  { label: "Meryem", personName: "Meryem", motherName: "" },
  { label: "Yusuf", personName: "Yusuf", motherName: "" },
];

export function useEbcedAnalysis() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("analysis");
  const [personName, setPersonName] = useState("Ahmet");
  const [motherName, setMotherName] = useState("Fatma");
  const [customArabic, setCustomArabic] = useState("");

  const [nameA, setNameA] = useState("Yusuf");
  const [nameB, setNameB] = useState("Zeynep");

  const analysisResult: PersonAnalysisResult | null = useMemo(() => {
    if (!personName.trim() && !customArabic.trim()) return null;
    return analyzePerson(personName, motherName, customArabic);
  }, [personName, motherName, customArabic]);

  const compatibilityResult: CompatibilityResult | null = useMemo(() => {
    if (!nameA.trim() || !nameB.trim()) return null;
    return compareTwoNames(nameA, nameB);
  }, [nameA, nameB]);

  const [inspirationIndex, setInspirationIndex] = useState(0);

  const applyPreset = (preset: NameInspiration) => {
    setActiveTab("analysis");
    setPersonName(preset.personName);
    setMotherName(preset.motherName);
    setCustomArabic("");
  };

  const applyNextInspiration = () => {
    const nextIndex = (inspirationIndex + 1) % CLASSICAL_INSPIRATIONS.length;
    setInspirationIndex(nextIndex);
    applyPreset(CLASSICAL_INSPIRATIONS[nextIndex]);
  };

  const applyDoubleNameExample = () => {
    applyPreset({ label: "Ahmet Emre", personName: "Ahmet Emre", motherName: "" });
  };

  return {
    activeTab,
    setActiveTab,
    personName,
    setPersonName,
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
    applyNextInspiration,
    applyDoubleNameExample,
  };
}
