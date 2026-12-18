import type { ElementType } from "@/src/data/ebcedAlphabet";

export const ebcedStyles = {
  container: "mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8",
  card: "rounded-2xl border border-[#D4AF37]/20 bg-[#0D1322]/85 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.45)]",
  subCard: "rounded-xl border border-white/10 bg-[#070B14]/65 p-4 sm:p-5",
  sectionTitle: "font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#F4EFE6]",
  label: "block text-sm font-medium text-[#E5DEC9] mb-1.5",
  input:
    "w-full min-h-[48px] rounded-xl border border-[#D4AF37]/25 bg-[#070B14]/90 px-4 py-2.5 text-base text-[#F4EFE6] placeholder:text-[#6C7893] transition-colors focus:border-[#F3D98B] focus:outline-none",
  primaryButton:
    "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C89F28] via-[#E5C158] to-[#C89F28] px-6 py-3 text-sm font-semibold text-[#070B14] shadow-[0_8px_24px_rgba(212,175,55,0.28)] transition hover:brightness-110 active:scale-[0.99] cursor-pointer",
  secondaryButton:
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/30 bg-[#121A2E]/70 px-4 py-2 text-sm font-medium text-[#F3D98B] transition hover:border-[#F3D98B]/60 hover:bg-[#18233D] cursor-pointer",
  chip:
    "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D4AF37]/25 bg-[#121A2E]/80 px-3.5 py-1.5 text-xs font-medium text-[#E5DEC9] transition hover:border-[#F3D98B]/60 hover:text-[#F3D98B] cursor-pointer",
  tabList:
    "inline-flex w-full sm:w-fit shrink-0 rounded-xl border border-[#D4AF37]/20 bg-[#070B14]/80 p-1",
  tabButton:
    "relative flex-1 sm:flex-none whitespace-nowrap rounded-lg px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer text-[#9AA6BE] hover:text-[#F4EFE6] aria-selected:bg-[#121A2E] aria-selected:text-[#F3D98B] aria-selected:after:content-[''] aria-selected:after:absolute aria-selected:after:inset-x-3 aria-selected:after:bottom-0 aria-selected:after:border-b-2 aria-selected:after:border-[#F3D98B]",
} as const;

export const ELEMENT_BADGE_STYLES: Record<
  ElementType,
  { badge: string; bar: string; border: string; label: string }
> = {
  ates: {
    badge: "border-amber-500/40 bg-amber-500/15 text-amber-300",
    bar: "bg-gradient-to-r from-amber-500 to-orange-400",
    border: "border-amber-500/30",
    label: "Ateş (Nârî)",
  },
  hava: {
    badge: "border-sky-400/40 bg-sky-400/15 text-sky-300",
    bar: "bg-gradient-to-r from-sky-400 to-cyan-300",
    border: "border-sky-400/30",
    label: "Hava (Hevâî)",
  },
  su: {
    badge: "border-teal-400/40 bg-teal-400/15 text-teal-300",
    bar: "bg-gradient-to-r from-teal-400 to-emerald-300",
    border: "border-teal-400/30",
    label: "Su (Mâî)",
  },
  toprak: {
    badge: "border-stone-400/40 bg-stone-400/15 text-stone-200",
    bar: "bg-gradient-to-r from-stone-400 to-amber-200/80",
    border: "border-stone-400/30",
    label: "Toprak (Hâkî)",
  },
};
