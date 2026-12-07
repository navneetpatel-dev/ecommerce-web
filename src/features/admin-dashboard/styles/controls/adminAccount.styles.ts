export const adminAccountStyles = {
  item: "space-y-1 py-3 first:pt-0 last:pb-0",
  itemHead: "flex flex-wrap items-center justify-between gap-2",
  itemTitle: "min-w-0 break-words text-body-sm font-medium text-ink",
  itemMeta: "text-caption text-ink-muted",
  itemBody: "break-words text-body-sm text-ink-muted",
  chips: "flex flex-wrap gap-1.5",
  chip: "border border-line px-1.5 py-0.5 text-caption text-ink-muted",
  chipWarn:
    "border border-warning/40 bg-warning-subtle px-1.5 py-0.5 text-caption text-ink",
  chipOk:
    "border border-success/40 bg-success-subtle px-1.5 py-0.5 text-caption text-ink",
  balances: "grid grid-cols-1 gap-3 sm:grid-cols-3",
  balance: "min-w-0 space-y-1 border border-line bg-paper p-3",
  balanceLabel: "text-caption text-ink-muted",
  balanceValue: "text-h3 font-semibold text-ink tabular-nums",
  form: "space-y-3",
  formRow: "grid gap-3 sm:grid-cols-2",
  actions: "flex flex-wrap items-center gap-2",
  pickList: "space-y-1.5",
  pickButton: "h-auto w-full justify-start whitespace-normal py-2 text-left",
  amountPositive: "text-success tabular-nums",
  amountNegative: "text-danger tabular-nums",
} as const;
