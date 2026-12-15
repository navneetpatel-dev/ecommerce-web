export const shareDialogStyles = {
  channelGrid: "grid grid-cols-3 gap-2.5 xs:grid-cols-4",
  channelButton:
    "flex min-w-0 flex-col items-center gap-1.5 rounded-lg border border-line bg-surface p-2.5 text-center transition-colors hover:border-brand hover:bg-brand-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  channelIcon:
    "flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-subtle text-brand",
  channelGlyph: "size-5",
  compactChannelGlyph: "size-4",
  channelLabel: "text-caption font-medium text-ink [overflow-wrap:anywhere]",
  copyFailure: "text-caption text-danger",
} as const;
