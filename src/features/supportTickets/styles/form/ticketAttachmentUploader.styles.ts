export const ticketAttachmentUploaderStyles = {
  list: "flex flex-wrap gap-2",
  item: "relative h-20 w-20 overflow-hidden border border-line bg-paper max-sm:h-auto rounded-md",
  preview: "h-full w-full max-sm:relative max-sm:aspect-square max-sm:h-auto",
  video: "h-full w-full object-cover",
  img: "object-cover",
  removeBtn:
    "absolute inset-x-0 bottom-0 bg-media-scrim/70 px-1 py-0.5 max-sm:static max-sm:flex max-sm:min-h-11 max-sm:w-full max-sm:items-center max-sm:justify-center max-sm:whitespace-normal text-caption text-media-ink",

  root: "space-y-2",
  label: "text-body-sm font-medium text-ink",
  hint: "text-body-sm leading-snug text-info",
  btnRow: "flex flex-wrap items-center gap-2",
  fileInput: "sr-only",
  counterText: "text-caption tabular-nums text-ink-muted",
  statusText: "text-body-sm text-ink-muted",
} as const;
