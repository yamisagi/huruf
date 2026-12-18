export const heroStyles = {
  header: "relative overflow-hidden border-b border-[#D4AF37]/15 pt-6 pb-12 sm:pt-8 sm:pb-16",
  topBar: "mb-4 flex justify-end sm:mb-2",
  content: "flex flex-col items-center text-center",
  emblem:
    "mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#0D1322] shadow-[0_0_30px_rgba(212,175,55,0.2)]",
  emblemIcon: "h-8 w-8 text-[#F3D98B]",
  eyebrow:
    "mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#121A2E]/80 px-4 py-1 text-xs font-medium tracking-widest text-[#F3D98B] uppercase",
  eyebrowIcon: "h-3.5 w-3.5",
  title: "font-display text-4xl font-semibold tracking-tight text-[#F4EFE6] sm:text-5xl lg:text-6xl",
  subtitle: "mt-4 max-w-2xl text-base leading-relaxed text-[#A8B3C9] sm:text-lg",
  actions: "mt-7 flex flex-wrap items-center justify-center gap-3",
  buttonIcon: "h-4 w-4",
} as const;
