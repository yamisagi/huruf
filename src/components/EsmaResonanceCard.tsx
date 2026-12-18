import type { EsmaEntry } from "@/src/data/esmaulHusna";
import { analysisStyles } from "./analysisStyles";
import { ebcedStyles } from "./ebcedStyles";

interface EsmaResonanceCardProps {
  esmas: EsmaEntry[];
  combinedTotal: number;
}

export function EsmaResonanceCard({ esmas, combinedTotal }: EsmaResonanceCardProps) {
  return (
    <div className={ebcedStyles.subCard}>
      <div className={analysisStyles.esmaHeader}>
        <h3 className={analysisStyles.elementTitle}>Esmâü&apos;l-Hüsnâ Rezonansı</h3>
        <p className={analysisStyles.esmaSubtitle}>
          Toplam ebced değerinize ({combinedTotal}) sayısal olarak en yakın klasik esmâ eşleşmeleri
        </p>
      </div>

      <div className={analysisStyles.esmaGrid}>
        {esmas.map((esma) => {
          const diff = Math.abs(esma.ebced - combinedTotal);
          return (
            <div key={esma.name} className={analysisStyles.esmaCard}>
              <div>
                <div className={analysisStyles.esmaTitleRow}>
                  <span className={analysisStyles.esmaName}>{esma.name}</span>
                  <span className={analysisStyles.esmaValuePill}>Ebced: {esma.ebced}</span>
                </div>
                <p className={analysisStyles.esmaMeaning}>{esma.meaning}</p>
                <p className={analysisStyles.esmaDiff}>
                  {diff === 0 ? "Tam sayısal tevafuk" : `Fark: ${diff}`}
                </p>
              </div>
              <span className={analysisStyles.esmaArabic} dir="rtl">
                {esma.arabic}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
