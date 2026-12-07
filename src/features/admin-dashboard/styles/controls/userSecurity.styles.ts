export const userSecurityStyles = {
  sessionList: "divide-y divide-line",
  sessionItem:
    "flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0",
  sessionLeft: "flex min-w-0 items-center gap-3",
  sessionIconWrap:
    "flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-paper text-ink-muted",
  sessionInfo: "min-w-0 space-y-0.5",
  sessionDevice: "text-body-sm font-medium text-ink",
  sessionMeta: "text-caption text-ink-muted",
  actions: "flex flex-wrap items-center gap-2",
  modeChoice: "space-y-2",
} as const;
