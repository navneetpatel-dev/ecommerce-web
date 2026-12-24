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

const toneEmblemClasses: Record<AppDialogTone, string> = {
  brand: "border-brand/25 bg-brand/10 text-brand",
  info: "border-info/25 bg-info/10 text-info",
  warning: "border-warning/25 bg-warning/10 text-warning",
  danger: "border-danger/25 bg-danger/10 text-danger",
};

export const appDialogStyles = {
  size: sizeClasses,
  toneEmblem: toneEmblemClasses,
  content: "w-full max-h-[min(92dvh,56rem)] overflow-clip p-0",
  body: "min-h-0 overflow-clip max-sm:block max-sm:overflow-y-auto",
  header:
    "shrink-0 space-y-0 px-4 pt-5 pb-2 pr-12 max-sm:pr-16 text-left sm:px-7 sm:pt-6 sm:pb-2 sm:pr-16 [@media(max-height:500px)]:py-3",
  headingRow: "flex min-w-0 items-start gap-3 sm:gap-4",
  emblem:
    "hidden size-11 shrink-0 items-center justify-center rounded-2xl border shadow-elevation-1 sm:flex sm:size-12",
  icon: "size-5 sm:size-6",
  headingCopy: "min-w-0 flex-1 space-y-1.5",
  title:
    "break-words font-display text-h3 sm:text-h2 font-semibold tracking-tight text-ink",
  description:
    "max-w-2xl text-caption leading-relaxed text-ink-muted [overflow-wrap:anywhere] sm:text-body-sm sm:[@media(max-height:500px)]:hidden",
  headerExtra: "mt-3 flex flex-wrap items-center gap-2",
  form: "flex min-h-0 flex-1 flex-col",
  fields:
    "min-h-0 min-w-0 flex-1 overflow-y-auto max-sm:overflow-visible overscroll-contain p-4 sm:p-7",
  fieldsPlain:
    "app-dialog-scroll min-h-0 min-w-0 flex-1 overflow-y-auto max-sm:overflow-visible overscroll-contain px-4 pt-4 sm:px-7 sm:pt-7 [--dialog-pad:1rem] sm:[--dialog-pad:1.75rem] space-y-5",
  fieldset: "m-0 min-w-0 space-y-5 border-0 p-0 disabled:opacity-70",
  footer:
    "shrink-0 space-y-2 border-t border-line/70 bg-surface px-4 py-3 sm:space-y-3 sm:px-7 sm:py-4",
  footerRow:
    "flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between",
  footerNote:
    "flex items-start gap-2 text-caption leading-relaxed text-ink-muted [overflow-wrap:anywhere] sm:[@media(max-height:500px)]:hidden",
  noteIcon: "mt-0.5 size-3.5 shrink-0 text-brand",
  actions:
    "grid min-w-0 grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2 max-[359px]:grid-cols-1 sm:ml-auto sm:w-fit sm:max-w-full sm:grid-cols-[minmax(7rem,auto)_minmax(9rem,auto)]",
  singleAction: "flex min-w-0 justify-end sm:ml-auto",
  cancel:
    "order-1 min-h-11 w-full whitespace-normal rounded-lg max-sm:h-auto max-sm:max-h-none max-sm:py-2 max-[359px]:order-3 max-[359px]:border-0 max-[359px]:bg-transparent",
  submitWrap:
    "order-2 block min-w-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
  disabledTooltip:
    "[--tooltip-max-width:26rem] whitespace-pre-line rounded-xl px-4 py-3 text-caption leading-relaxed",
  submit:
    "order-2 min-h-11 w-full whitespace-normal rounded-lg max-sm:h-auto max-sm:max-h-none max-sm:py-2",
  buttonIcon: "size-4",
  section: "min-w-0 space-y-4",
  sectionHeading: "flex min-w-0 items-start gap-3",
  sectionEmblem:
    "flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand",
  sectionIcon: "size-4",
  sectionCopy: "min-w-0 space-y-1",
  sectionTitle: "text-body-lg font-semibold tracking-tight text-ink",
  sectionHint: "text-caption leading-relaxed text-ink-muted",
} as const;
