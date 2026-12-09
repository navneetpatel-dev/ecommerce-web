export const bugReportFormStyles = {
  header:
    "flex flex-col gap-4 border-b border-line/70 pb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6",
  headerTitleWrap: "min-w-0 space-y-1.5",
  headerTitle:
    "font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
  headerDesc: "max-w-3xl text-body leading-relaxed text-ink-muted",
  submitHint: "max-sm:w-full",
  headerSubmitBtn: "shrink-0 max-sm:w-full",

  footerAttachmentError: "text-body-sm text-danger",

  counterText: "mt-1 text-[0.75rem] tabular-nums text-ink-muted",
  form: "w-full min-w-0",
  stack: "space-y-8 max-sm:space-y-5",
} as const;
