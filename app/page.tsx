import { EbcedReferenceSection } from "@/src/components/EbcedReferenceSection";
import { EbcedWorkspace } from "@/src/components/EbcedWorkspace";
import { HeroHeader } from "@/src/components/HeroHeader";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <HeroHeader />
      <main className="flex-1">
        <EbcedWorkspace />
        <EbcedReferenceSection />
      </main>
      <footer className="border-t border-[#D4AF37]/15 py-6 text-center text-xs text-[#7E8AA3]">
        Hurûf — Klasik Ebced-i Kebîr ve Osmanlıca İmlâ Rehberi
      </footer>
    </div>
  );
}
