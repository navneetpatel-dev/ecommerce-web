export const returnRequestCardStyles = {
  card: "relative border border-line bg-surface-raised px-5 py-4",
  header: "flex flex-wrap items-start justify-between gap-3",
  contentCol: "min-w-0 max-sm:[overflow-wrap:anywhere]",
  cardLink:
    "block font-medium text-ink after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-brand",
  title: "font-medium text-ink",
  subMeta: "mt-1 text-body-sm text-ink-muted",
  reason: "mt-1 text-[0.875rem] text-ink-muted",
  refundBox: "mt-1 space-y-0.5 text-body-sm tabular-nums text-ink",
  refundMuted: "text-ink-muted",
  refundDanger: "text-danger",
  creditNote: "mt-1 text-body-sm text-ink-muted",
  creditNoteAction: "relative z-[1] mt-3 w-fit",
  timelineGrid: "mt-5 grid gap-6 border-t border-line pt-5 md:grid-cols-2",
  eyebrowMargin: "mb-3",
  sectionDivided: "mt-5 border-t border-line pt-5",
  rejectionBanner:
    "rounded-md border border-line bg-surface-muted px-3 py-2 text-body-sm text-danger",
  breakdownList:
    "mt-2 space-y-0.5 border-t border-line pt-2 text-body-sm text-ink-muted",
  breakdownRow:
    "flex justify-between gap-4 max-sm:flex-wrap max-sm:gap-x-3 max-sm:gap-y-1",
  breakdownValue: "max-sm:[overflow-wrap:anywhere] tabular-nums text-ink",
  breakdownMethodGroup:
    "mt-2 space-y-0.5 border-t border-line pt-2 text-body-sm text-ink-muted",
  breakdownMethodList: "space-y-0.5",
  breakdownGroupCaption:
    "text-[0.75rem] font-medium uppercase tracking-[0.04em] text-ink-muted",
} as const;
