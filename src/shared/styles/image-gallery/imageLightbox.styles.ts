const navigationButton =
  "absolute top-1/2 z-10 size-11 min-h-11 max-h-11 -translate-y-1/2 rounded-full border border-line bg-surface text-ink shadow-elevation-1 disabled:opacity-40 sm:size-12 sm:min-h-12 sm:max-h-12 [&_svg]:!size-5";

export const imageLightboxStyles = {
  trigger:
    "tap-target cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  fillTrigger: "absolute inset-0 block size-full",
  dialog: "p-0 animate-fade-in motion-reduce:animate-none bg-paper",
  dialogBody: "overflow-hidden",
  modalContainer:
    "grid min-h-0 min-w-0 flex-1 grid-rows-[auto_minmax(0,1fr)_auto] pt-[env(safe-area-inset-top,0px)] pr-[env(safe-area-inset-right,0px)] pb-[env(safe-area-inset-bottom,0px)] pl-[env(safe-area-inset-left,0px)]",
  header:
    "flex min-w-0 items-center gap-3 border-b border-line bg-surface px-4 py-2 sm:gap-5 sm:px-7 sm:py-3",
  title:
    "min-w-0 flex-1 max-sm:[overflow-wrap:anywhere] sm:truncate text-body font-semibold sm:text-body-lg",
  closeButton: "size-11 shrink-0 hover:bg-brand-subtle",
  counterBadge:
    "shrink-0 rounded-full bg-paper px-3 py-1 text-caption font-medium tabular-nums text-ink-muted",
  viewport: "relative min-h-0 min-w-0 touch-none overflow-hidden",
  transformLayer:
    "absolute inset-0 px-3 py-3 will-change-transform sm:px-20 sm:py-5",
  imageWrapper: "relative h-full w-full",
  imageFit: "object-contain",
  video: "h-full w-full bg-media-scrim object-contain",
  videoThumb: "size-5 text-ink",
  loading: "grid h-full place-items-center p-6",
  skeleton: "h-full max-h-[28rem] w-full max-w-2xl rounded-xl",
  navPrevButton: `${navigationButton} left-3 sm:left-6`,
  navNextButton: `${navigationButton} right-3 sm:right-6`,
  filmstrip: "flex min-w-0 justify-center px-3 pb-3 sm:px-6 sm:pb-5",
  thumbnailStrip:
    "w-fit max-w-full rounded-2xl border border-line bg-surface p-2 shadow-elevation-1",
  thumbnailThumb: "size-12 min-h-12 max-h-none sm:size-14 sm:min-h-14",
} as const;

export const productImagePlaceholderStyles = {
  root: "absolute inset-0 flex items-center justify-center bg-brand-subtle/80 text-ink-faint",
  iconBox:
    "flex h-[28%] w-[28%] max-h-14 max-w-14 min-h-9 min-w-9 items-center justify-center opacity-80",
  svg: "h-full w-full",
} as const;
