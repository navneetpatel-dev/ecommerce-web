export const walletRechargePanelStyles = {
  container:
    "border border-line bg-surface-raised p-5 shadow-elevation-1 md:p-6 rounded-lg",
  heading: "text-body font-semibold text-ink",
  subheading: "mt-1 text-[0.875rem] text-ink-muted",
  maxBalanceNote: "mt-2 text-caption leading-relaxed text-info",
  presetsGrid:
    "mt-4 grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] max-sm:grid-cols-[repeat(auto-fill,minmax(min(100%,6.5rem),1fr))] gap-2",
  presetButton:
    "h-auto min-h-9 max-sm:min-h-11 max-sm:max-h-none max-sm:whitespace-normal justify-start px-3 py-2",
  presetContent: "flex flex-col items-start leading-tight",
  customAmountWrapper: "mt-4 space-y-3",
  customAmountRow: "grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end",
  customAmountInput: "max-sm:[&>input]:min-h-11",
  previewText: "mt-3 text-[0.875rem] text-ink-muted",
  errorText: "mt-3 text-body-sm text-danger",
  successText: "mt-3 text-body-sm text-success",
  termsNotice: "mt-4 text-caption leading-relaxed text-ink-faint",
} as const;
