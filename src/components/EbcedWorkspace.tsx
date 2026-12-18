"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { Scale, Sparkles } from "lucide-react";
import { useEbcedAnalysis } from "@/src/hooks/useEbcedAnalysis";
import { useLanguage } from "@/src/lib/i18n";
import { AnalysisResultPanel } from "./AnalysisResultPanel";
import { CompatibilityPanel } from "./CompatibilityPanel";
import { compatibilityStyles } from "./compatibilityStyles";
import { ebcedStyles } from "./ebcedStyles";
import { InspirationStudio, type StudioMode } from "./InspirationStudio";
import { NameAnalyzerForm } from "./NameAnalyzerForm";

export function EbcedWorkspace() {
  const { t } = useLanguage();
  const [studioMode, setStudioMode] = useState<StudioMode | null>(null);
  const {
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
    applyInspirationName,
  } = useEbcedAnalysis();

  const toggleStudioMode = (target: StudioMode) => {
    setStudioMode((current) => (current === target ? null : target));
  };

  const handleTabSelect = (tab: "analysis" | "compatibility") => {
    setActiveTab(tab);
    if (studioMode !== null) {
      setStudioMode(null);
    }
  };

  return (
    <section
      id="hesaplayici"
      className={`${ebcedStyles.container} ${compatibilityStyles.workspaceSection}`}
    >
      <div className={`${ebcedStyles.card} ${compatibilityStyles.workspaceCard}`}>
        <div className={compatibilityStyles.toolbar}>
          <div
            role="tablist"
            aria-label={t.workspace.tabListLabel}
            className={ebcedStyles.tabList}
          >
            <button
              type="button"
              role="tab"
              id="tab-analysis"
              aria-selected={activeTab === "analysis"}
              onClick={() => handleTabSelect("analysis")}
              className={ebcedStyles.tabButton}
            >
              {t.workspace.analysisTab}
            </button>
            <button
              type="button"
              role="tab"
              id="tab-compatibility"
              aria-selected={activeTab === "compatibility"}
              onClick={() => handleTabSelect("compatibility")}
              className={ebcedStyles.tabButton}
            >
              {t.workspace.compatibilityTab}
            </button>
          </div>

          <div className={compatibilityStyles.presetsRow}>
            <button
              type="button"
              aria-expanded={studioMode === "inspiration"}
              aria-controls="inspiration-studio-panel"
              onClick={() => toggleStudioMode("inspiration")}
              className={`${ebcedStyles.chip} ${
                studioMode === "inspiration"
                  ? "border-[#F3D98B] bg-[#18233D] text-[#F3D98B] shadow-[0_0_16px_rgba(212,175,55,0.18)]"
                  : ""
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              {t.workspace.classicalInspiration}
            </button>
            <button
              type="button"
              aria-expanded={studioMode === "balancer"}
              aria-controls="inspiration-studio-panel"
              onClick={() => toggleStudioMode("balancer")}
              className={`${ebcedStyles.chip} ${
                studioMode === "balancer"
                  ? "border-[#F3D98B] bg-[#18233D] text-[#F3D98B] shadow-[0_0_16px_rgba(212,175,55,0.18)]"
                  : ""
              }`}
            >
              <Scale className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              {t.workspace.doubleNameExample}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {studioMode !== null && (
            <InspirationStudio
              key="inspiration-studio"
              mode={studioMode}
              personName={personName}
              onModeChange={setStudioMode}
              onClose={() => setStudioMode(null)}
              onSelectName={applyInspirationName}
            />
          )}
        </AnimatePresence>

        <div
          role="tabpanel"
          aria-labelledby="tab-analysis"
          hidden={activeTab !== "analysis"}
          className={compatibilityStyles.analysisTabPanel}
        >
          <NameAnalyzerForm
            personName={personName}
            motherName={motherName}
            customArabic={customArabic}
            onPersonNameChange={setPersonName}
            onMotherNameChange={setMotherName}
            onCustomArabicChange={setCustomArabic}
          />
          <AnalysisResultPanel
            result={analysisResult}
            onCustomArabicChange={setCustomArabic}
          />
        </div>

        <div
          role="tabpanel"
          aria-labelledby="tab-compatibility"
          hidden={activeTab !== "compatibility"}
        >
          <CompatibilityPanel
            nameA={nameA}
            nameB={nameB}
            onNameAChange={setNameA}
            onNameBChange={setNameB}
            result={compatibilityResult}
          />
        </div>
      </div>
    </section>
  );
}
