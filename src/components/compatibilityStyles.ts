export const compatibilityStyles = {
  workspaceSection: "py-10 sm:py-12",
  workspaceCard: "p-5 sm:p-8",
  toolbar:
    "flex flex-wrap items-center justify-center lg:justify-between gap-3 border-b border-[#D4AF37]/15 pb-5 mb-6",
  presetsRow: "flex flex-wrap items-center justify-center lg:justify-end gap-2 shrink-0",
  presetsLabel: "text-xs text-[#8A96B0]",
  analysisTabPanel: "space-y-6",

  wrapper: "space-y-5",
  formGrid: "grid gap-4 sm:grid-cols-2",
  resultStack: "space-y-4",
  resultGrid: "grid gap-4 sm:grid-cols-3",
  nameLabel: "text-xs text-[#9AA6BE]",
  arabicText: "mt-1 font-arabic text-2xl text-[#F3D98B]",
  metaRow: "mt-2 flex items-center justify-between text-xs",
  ebcedText: "text-[#CBD5E1]",
  elementPill: "rounded-full border px-2 py-0.5",
  harmonyCard:
    "flex flex-col items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#121A2E]/85 p-4 text-center",
  harmonyIcon: "h-6 w-6 text-[#F3D98B] mb-1",
  harmonyScore: "font-display text-3xl font-bold text-[#F3D98B]",
  harmonyTier: "text-xs font-semibold text-[#F4EFE6]",
  harmonySign: "mt-1 text-[11px] text-[#9AA6BE]",
  summaryTitle: "font-display text-lg font-semibold text-[#F3D98B] mb-1.5",
  summaryBody: "text-sm leading-relaxed text-[#CBD5E1]",
  emptyState:
    "rounded-xl border border-dashed border-[#D4AF37]/25 bg-[#070B14]/40 p-8 text-center text-sm text-[#9AA6BE]",
} as const;
