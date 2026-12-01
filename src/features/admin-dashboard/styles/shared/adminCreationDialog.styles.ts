export const adminCreationDialogStyles = {
  content:
    "w-full max-w-3xl max-h-[min(92dvh,56rem)] overflow-clip rounded-2xl border-line bg-surface p-0 shadow-2xl",
  body: "min-h-0 overflow-clip",
  header:
    "shrink-0 space-y-0 border-b border-line bg-gradient-to-br from-brand/10 via-surface to-surface px-4 py-4 pr-12 text-left sm:px-7 sm:py-6 sm:pr-16 [@media(max-height:500px)]:py-3",
  headingRow: "flex min-w-0 items-start gap-3 sm:gap-4",
  emblem:
    "hidden size-11 shrink-0 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10 text-brand shadow-xs sm:flex sm:size-12",
  icon: "size-5 sm:size-6",
  headingCopy: "min-w-0 space-y-1.5",
  eyebrow: "text-caption font-semibold uppercase tracking-widest text-brand",
  title:
    "break-words font-display text-h3 sm:text-h2 font-semibold tracking-tight text-ink",
  description:
    "max-w-2xl line-clamp-2 text-caption leading-relaxed text-ink-muted sm:line-clamp-none sm:text-body-sm [@media(max-height:500px)]:hidden",
  form: "flex min-h-0 flex-1 flex-col",
  fields:
    "min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain bg-paper/40 p-4 sm:p-6",
  fieldset: "m-0 min-w-0 space-y-5 border-0 p-0 disabled:opacity-70",
  footer:
    "shrink-0 space-y-3 border-t border-line bg-surface px-4 py-4 sm:px-6",
  footerNote:
    "flex items-start gap-2 text-caption leading-relaxed text-ink-muted [@media(max-height:500px)]:hidden",
  noteIcon: "mt-0.5 size-3.5 shrink-0 text-brand",
  actions:
    "grid min-w-0 grid-cols-1 gap-2 min-[400px]:grid-cols-2 sm:ml-auto sm:max-w-md",
  cancel:
    "order-2 w-full whitespace-normal rounded-xl sm:order-1 min-[400px]:order-1",
  submitWrap:
    "order-1 block min-w-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand/40 min-[400px]:order-2 sm:order-2",
  disabledTooltip:
    "max-w-[min(26rem,calc(100vw-2rem))] whitespace-pre-line break-words rounded-xl px-4 py-3 text-caption leading-relaxed",
  submit:
    "order-1 w-full whitespace-normal rounded-xl shadow-sm sm:order-2 min-[400px]:order-2",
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
  gridTwo: "grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2",
  radioGroup: "grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2",
  radioLabel:
    "flex min-w-0 cursor-pointer items-start gap-3 rounded-xl border border-line bg-paper/40 p-4 transition-colors hover:border-brand/40 hover:bg-brand-subtle focus-within:ring-2 focus-within:ring-brand/40",
  radioLabelActive:
    "flex min-w-0 cursor-pointer items-start gap-3 rounded-xl border border-brand/60 bg-brand/5 p-4 shadow-xs ring-1 ring-brand/10 focus-within:ring-2 focus-within:ring-brand/40",
  radioInput: "mt-1 size-4 shrink-0 accent-brand",
  radioTextWrap: "block min-w-0 space-y-1",
  radioTitle: "block break-words text-body-sm font-semibold text-ink",
  radioHint: "block break-words text-caption leading-relaxed text-ink-muted",
  option: "rounded-xl border border-line/70 bg-paper/40 p-3.5",
  error:
    "rounded-xl border border-danger/25 bg-danger-subtle px-4 py-3 text-body-sm text-danger",
  toolbar: "flex justify-end",
} as const;
