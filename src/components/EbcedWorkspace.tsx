"use client";

import { Shuffle, Sparkles } from "lucide-react";
import { useEbcedAnalysis } from "@/src/hooks/useEbcedAnalysis";
import { AnalysisResultPanel } from "./AnalysisResultPanel";
import { CompatibilityPanel } from "./CompatibilityPanel";
import { compatibilityStyles } from "./compatibilityStyles";
import { ebcedStyles } from "./ebcedStyles";
import { NameAnalyzerForm } from "./NameAnalyzerForm";

export function EbcedWorkspace() {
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
    applyNextInspiration,
    applyDoubleNameExample,
  } = useEbcedAnalysis();

  return (
    <section
      id="hesaplayici"
      className={`${ebcedStyles.container} ${compatibilityStyles.workspaceSection}`}
    >
      <div className={`${ebcedStyles.card} ${compatibilityStyles.workspaceCard}`}>
        <div className={compatibilityStyles.toolbar}>
          <div role="tablist" aria-label="Ebced analiz modları" className={ebcedStyles.tabList}>
            <button
              type="button"
              role="tab"
              id="tab-analysis"
              aria-selected={activeTab === "analysis"}
              onClick={() => setActiveTab("analysis")}
              className={ebcedStyles.tabButton}
            >
              İsim &amp; Mizaç Analizi
            </button>
            <button
              type="button"
              role="tab"
              id="tab-compatibility"
              aria-selected={activeTab === "compatibility"}
              onClick={() => setActiveTab("compatibility")}
              className={ebcedStyles.tabButton}
            >
              İki İsim Uyumu
            </button>
          </div>

          <div className={compatibilityStyles.presetsRow}>
            <button
              type="button"
              onClick={applyNextInspiration}
              className={`${ebcedStyles.chip} inline-flex items-center gap-1.5`}
            >
              <Shuffle className="h-3 w-3 text-[#D4AF37]" aria-hidden="true" />
              Klasik İsim İlhamı
            </button>
            <button
              type="button"
              onClick={applyDoubleNameExample}
              className={`${ebcedStyles.chip} inline-flex items-center gap-1.5`}
            >
              <Sparkles className="h-3 w-3 text-[#D4AF37]" aria-hidden="true" />
              Çift İsim Örneği
            </button>
          </div>
        </div>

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
          <AnalysisResultPanel result={analysisResult} />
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
