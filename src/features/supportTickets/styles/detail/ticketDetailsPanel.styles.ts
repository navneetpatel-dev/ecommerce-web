export const ticketDetailsPanelStyles = {
  header:
    "border-b border-line/80 px-4 py-3.5 sm:px-5 [&>p]:!text-body-sm [&>p]:!text-ink",
  content: "space-y-4 px-4 py-4 sm:px-5 sm:py-5",
  list: "grid gap-3 text-body-sm",
  row: "flex items-center justify-between gap-3 max-sm:flex-wrap max-sm:gap-y-1",
  rowDivided:
    "flex items-center justify-between gap-3 max-sm:flex-wrap max-sm:gap-y-1 border-t border-line/60 pt-3",
  label: "text-ink-muted",
  valBold: "min-w-0 max-sm:[overflow-wrap:anywhere] font-medium text-ink",
  valText: "min-w-0 max-sm:[overflow-wrap:anywhere] text-ink",
  valTruncated: "min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate text-ink",
  valMono:
    "min-w-0 max-sm:[overflow-wrap:anywhere] font-mono text-caption text-ink",
  sectionDivided: "border-t border-line/60 pt-4",
  requestText:
    "mt-2 whitespace-pre-wrap text-body-sm leading-relaxed text-ink-muted",
  actionsRow:
    "flex flex-wrap gap-2 max-sm:flex-col border-t border-line/60 pt-4",
} as const;
