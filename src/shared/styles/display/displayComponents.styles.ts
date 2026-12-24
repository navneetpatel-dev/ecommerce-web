import {
  MOBILE_HELP_PANEL_HEIGHT_CLASS,
  MOBILE_HELP_RAIL_CLASS,
} from "@/shared/constants/layout/mobileRails";

export const detailQuerySkeletonStyles = {
  container: "storefront-container space-y-3 py-6 md:py-8",
  hero: "h-14 w-full max-w-xl",
  body: "h-64 w-full rounded-md",
} as const;

export const emptyStateStyles = {
  container:
    "mx-auto flex flex-col items-center px-4 py-12 text-center md:py-16",
  defaultMaxWidth: "max-w-md",
  iconWrap:
    "mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface shadow-elevation-1",
  icon: "h-5 w-5 text-ink-muted",
  eyebrow: "text-eyebrow mb-2",
  heading:
    "font-display font-semibold tracking-tight text-ink text-h3 leading-[1.25]",
  message: "max-w-[36ch] text-body leading-[1.55] text-ink-muted",
  messageWithHeading: "mt-2",
  actions: "mt-7 flex flex-wrap items-center justify-center gap-2.5",
  button: "min-w-[9.5rem]",
} as const;

export const emptyCartStateStyles = {
  container: "relative",
  radialGlow: "hidden",
  inner: "storefront-container relative py-16 md:py-20",
} as const;

export const statCardStyles = {
  sizes: {
    sm: "[--figure-max:1.375rem]",
    md: "[--figure-max:1.75rem]",
    lg: "[--figure-max:1.75rem]",
  },
  /** The figure shrinks with its tile, so a long amount never spills out of a phone-width card. */
  content: "@container mt-auto max-sm:px-4 max-sm:pb-4",
  /** The figure sits on the card's floor, so a wrapped title never knocks it out of line. */
  card: "flex h-full flex-col",
  header: "max-sm:p-4 pb-3 max-sm:pb-3",
  /** Title line and icon are both 16px tall, so the icon centres on the first line. */
  headerLayout: "flex-row items-start justify-between gap-2 space-y-0",
  titleTone:
    "min-w-0 text-body-sm leading-4 font-normal text-ink-muted max-sm:text-caption max-sm:leading-4",
  icon: "h-4 w-4 shrink-0 text-ink-faint",
  skeleton: "h-10 w-32",
  value: "fit-figure tabular-nums font-bold",
} as const;

export const ratingStarsStyles = {
  starFill: "fill-warning text-warning",
  starEmpty: "fill-none text-line",
  halfWrap: "relative",
  halfOverlay: "absolute inset-0 overflow-hidden w-1/2",
  sizeMd: "h-5 w-5",
  sizeSm: "h-3.5 w-3.5",
  count: "text-body-sm text-ink-muted",
  container: "flex items-center gap-1",
  starsRow: "flex",
  srOnly: "sr-only",
} as const;

export const successCheckmarkStyles = {
  container: "mx-auto mb-6 h-16 w-16",
  svg: "w-full h-full",
} as const;

export const truncatedTextStyles = {
  span: "block min-w-0 truncate",
  tooltipSpan: "block w-fit min-w-0 max-w-full truncate",
  tooltipContent:
    "whitespace-pre-wrap text-left font-normal normal-case tracking-normal",
} as const;

export const timelineStyles = {
  container: "relative",
  stepRow: "flex gap-4 pb-4 relative",
  connector: "absolute left-[5px] top-3 w-[2px] h-[calc(100%+12px)] bg-line",
  markerWrapper: "relative z-10 mt-0.5",
  dotCompleted:
    "flex h-3 w-3 items-center justify-center rounded-full bg-brand",
  checkIcon: "text-paper",
  dotCurrent:
    "flex h-3 w-3 items-center justify-center rounded-full bg-brand animate-pulse-ring",
  dotUpcoming: "flex h-3 w-3 items-center justify-center rounded-full bg-line",
  content: "flex-1 min-w-0",
  label: "text-body",
  labelUpcoming: "text-ink-muted",
  labelActive: "text-ink",
  timestamp: "text-body-sm text-ink-muted mt-0.5",
} as const;

export const shareButtonStyles = {
  mobileBtn: "h-11 w-11 shrink-0 rounded-full border-line px-0 md:hidden",
  desktopBtn:
    "hidden h-11 w-11 shrink-0 rounded-full border-line px-0 md:inline-flex",
  popoverContent: "w-64",
  popoverBody: "space-y-3",
  popoverTitle: "text-body font-medium text-ink",
  copyLinkBtn: "w-full justify-start gap-2 font-normal",
  linkIcon: "h-4 w-4",
  manualCopy: "space-y-2",
  manualCopyHint: "text-body-sm text-ink-muted",
  status: "sr-only",
} as const;

export const chatWidgetStyles = {
  container: `fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] left-6 z-40 hidden max-sm:z-[41] max-sm:left-auto max-sm:right-[calc(max(0.5rem,env(safe-area-inset-right,0px))+var(--mobile-help-offset,0px))] max-sm:block ${MOBILE_HELP_RAIL_CLASS} lg:block`,
  panel: `mb-4 w-80 max-sm:absolute max-sm:right-[calc(-1*var(--mobile-help-offset,0px))] max-sm:bottom-full max-sm:mb-2 max-sm:w-[min(20rem,calc(100vw-max(0.5rem,env(safe-area-inset-left,0px))-max(0.5rem,env(safe-area-inset-right,0px))))] max-sm:overflow-y-auto max-sm:overscroll-contain ${MOBILE_HELP_PANEL_HEIGHT_CLASS} rounded-lg border border-line bg-surface-raised p-5 shadow-elevation-3 motion-safe:animate-scale-in`,
  header: "flex items-start justify-between gap-3",
  title: "text-h3 font-semibold leading-tight text-ink",
  closeBtn:
    "-mr-2 -mt-1.5 h-8 w-8 max-sm:size-11 shrink-0 text-ink-muted hover:text-ink",
  closeIcon: "h-4 w-4",
  message: "mt-2 text-body leading-relaxed text-ink-muted",
  actions: "mt-5 flex flex-col gap-2.5",
  primaryLink:
    "inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-brand px-4 text-body font-medium text-on-brand transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  secondaryRow: "grid grid-cols-2 gap-2.5",
  secondaryLink:
    "inline-flex h-10 max-sm:h-auto max-sm:min-h-11 max-sm:flex-wrap max-sm:py-2 items-center justify-center gap-1.5 rounded-md border border-line bg-surface px-3 text-body-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-brand-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  linkIcon: "h-4 w-4 shrink-0",
  hours: "mt-4 border-t border-line pt-3 text-body-sm text-ink-muted",
  triggerBtn:
    "h-14 w-14 min-h-14 max-h-14 max-sm:size-11 max-sm:min-h-11 max-sm:max-h-11 rounded-full shadow-elevation-2 hover:shadow-elevation-3",
  icon: "h-6 w-6 text-ink",
} as const;

export const newsletterFormStyles = {
  form: "space-y-2",
  row: "flex items-stretch gap-2",
  input: "min-w-0 flex-1",
  submitBtn: "shrink-0",
  successMessage: "text-body-sm text-success",
} as const;

export const expandableTextStyles = {
  root: "min-w-0",
  clampByLines: {
    3: "line-clamp-3",
    4: "line-clamp-4",
    5: "line-clamp-5",
  },
  toggle:
    "mt-1 inline-flex max-sm:min-h-11 max-sm:min-w-11 items-center gap-1 text-body-sm font-medium text-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  toggleIcon: "h-3.5 w-3.5 transition-transform",
  toggleIconOpen: "rotate-180",
} as const;

export const characterCountStyles = {
  root: "mt-1.5 flex items-center justify-between gap-3 text-caption leading-tight",
  hint: "text-ink-muted",
  count: "ml-auto whitespace-nowrap tabular-nums text-ink-muted",
  countNear: "text-warning",
  countFull: "font-medium text-danger",
} as const;

/** Under the author's own review / question / answer while an edit is pending or was declined. */
export const revisionNoteStyles = {
  pending:
    "mt-2 flex items-start gap-1.5 text-body-sm leading-snug text-ink-muted",
  declined:
    "mt-2 flex items-start gap-1.5 text-body-sm leading-snug text-warning",
  icon: "mt-px h-3.5 w-3.5 shrink-0",
} as const;
