import { EbcedReferenceSection } from "@/src/components/EbcedReferenceSection";
import { EbcedWorkspace } from "@/src/components/EbcedWorkspace";
import { HeroHeader } from "@/src/components/HeroHeader";
import { SiteFooter } from "@/src/components/SiteFooter";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <HeroHeader />
      <main className="flex-1">
        <EbcedWorkspace />
        <EbcedReferenceSection />
      </main>
      <SiteFooter />
    </div>
  );
}
