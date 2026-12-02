export type AppDialogSize = "sm" | "md" | "lg" | "xl" | "2xl" | "full";
export type AppDialogTone = "brand" | "info" | "warning" | "danger";

const sizeClasses: Record<AppDialogSize, string> = {
  sm: "max-w-lg",
  md: "max-w-xl",
  lg: "max-w-2xl",
  xl: "max-w-3xl",
  "2xl": "max-w-5xl",
  full: "w-screen sm:w-[96vw] max-w-7xl sm:max-w-7xl h-[100dvh] sm:h-[90dvh] max-h-[100dvh] sm:max-h-[90dvh] rounded-none sm:rounded-2xl",
};

const toneHeaderClasses: Record<AppDialogTone, string> = {
  brand: "from-brand/10 via-surface to-surface",
  info: "from-info/10 via-surface to-surface",
  warning: "from-warning/10 via-surface to-surface",
  danger: "from-danger/10 via-surface to-surface",
};

const toneEmblemClasses: Record<AppDialogTone, string> = {
  brand: "border-brand/25 bg-brand/10 text-brand",
  info: "border-info/25 bg-info/10 text-info",
  warning: "border-warning/25 bg-warning/10 text-warning",
  danger: "border-danger/25 bg-danger/10 text-danger",
};

const toneEyebrowClasses: Record<AppDialogTone, string> = {
  brand: "text-brand",
  info: "text-info",
  warning: "text-warning",
  danger: "text-danger",
};

export const appDialogStyles = {
  size: sizeClasses,
  toneHeader: toneHeaderClasses,
  toneEmblem: toneEmblemClasses,
  toneEyebrow: toneEyebrowClasses,
  content:
    "w-full max-h-[min(92dvh,56rem)] overflow-clip rounded-2xl border-line bg-surface p-0 shadow-2xl",
  body: "min-h-0 overflow-clip",
  header:
    "shrink-0 space-y-0 border-b border-line bg-gradient-to-br px-4 py-4 pr-12 text-left sm:px-7 sm:py-6 sm:pr-16 [@media(max-height:500px)]:py-3",
  headingRow: "flex min-w-0 items-start gap-3 sm:gap-4",
  emblem:
    "hidden size-11 shrink-0 items-center justify-center rounded-2xl border shadow-xs sm:flex sm:size-12",
  icon: "size-5 sm:size-6",
  headingCopy: "min-w-0 flex-1 space-y-1.5",
  eyebrow: "text-caption font-semibold uppercase tracking-widest",
  title:
    "break-words font-display text-h3 sm:text-h2 font-semibold tracking-tight text-ink",
  description:
    "max-w-2xl line-clamp-2 text-caption leading-relaxed text-ink-muted sm:line-clamp-none sm:text-body-sm [@media(max-height:500px)]:hidden",
  headerExtra: "mt-3 flex flex-wrap items-center gap-2",
  form: "flex min-h-0 flex-1 flex-col",
  fields:
    "min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain bg-paper/40 p-4 sm:p-6",
  fieldsPlain:
    "app-dialog-scroll min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain bg-paper/40 px-4 pt-4 sm:px-6 sm:pt-6 [--dialog-pad:1rem] sm:[--dialog-pad:1.5rem] space-y-5",
  fieldset: "m-0 min-w-0 space-y-5 border-0 p-0 disabled:opacity-70",
  footer:
    "shrink-0 space-y-2 border-t border-line bg-surface px-4 py-2.5 sm:space-y-3 sm:px-6 sm:py-4",
  footerRow:
    "flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between",
  footerNote:
    "hidden sm:flex items-start gap-2 text-caption leading-relaxed text-ink-muted [@media(max-height:500px)]:hidden",
  noteIcon: "mt-0.5 size-3.5 shrink-0 text-brand",
  actions: "grid min-w-0 grid-cols-2 gap-2 sm:ml-auto sm:max-w-md",
  singleAction: "flex min-w-0 justify-end sm:ml-auto",
  cancel: "order-1 h-9 w-full whitespace-normal rounded-xl sm:h-10",
  submitWrap:
    "order-2 block min-w-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
  disabledTooltip:
    "max-w-[min(26rem,calc(100vw-2rem))] whitespace-pre-line break-words rounded-xl px-4 py-3 text-caption leading-relaxed",
  submit: "order-2 h-9 w-full whitespace-normal rounded-xl shadow-sm sm:h-10",
  buttonIcon: "size-4",
  section:
    "min-w-0 space-y-4 rounded-2xl border border-line/80 bg-surface p-4 shadow-xs sm:p-5",
  sectionHeading: "flex min-w-0 items-start gap-3",
  sectionEmblem:
    "flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand",
  sectionIcon: "size-4",
  sectionCopy: "min-w-0 space-y-1",
  sectionTitle: "text-body font-semibold tracking-tight text-ink",
  sectionHint: "text-caption leading-relaxed text-ink-muted",
} as const;
