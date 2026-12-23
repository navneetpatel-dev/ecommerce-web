import { cn } from "@/shared/utils/dom/cn";

export const addressCardStyles = {
  card: "flex flex-col border border-line bg-surface p-4 shadow-elevation-1 rounded-lg",
  details: "min-w-0 flex-1 max-sm:[overflow-wrap:anywhere]",
  recipient: "text-body-sm font-semibold text-ink",
  line1: "font-medium text-ink",
  line2: "mt-1 text-[0.875rem] text-ink-muted",
  country: "mt-0.5 text-body-sm text-ink-muted",
  defaultBadge: "mt-3 inline-block text-caption font-semibold text-brand",
  actionsRow:
    "mt-4 grid grid-cols-1 gap-1 min-[360px]:grid-cols-[1fr_1.35fr_1fr] sm:grid-cols-3 sm:gap-2 border-t border-line pt-3",
  actionButton: "w-full justify-center gap-1.5 max-sm:px-1",
  deleteButton:
    "w-full justify-center gap-1.5 max-sm:px-1 text-danger hover:text-danger",
  setDefaultButton: (isDefault: boolean) =>
    cn(
      "w-full justify-center gap-1.5 transition-colors max-sm:px-1",
      isDefault
        ? "text-brand hover:text-brand disabled:opacity-100"
        : "text-ink-muted hover:text-brand",
    ),
} as const;
