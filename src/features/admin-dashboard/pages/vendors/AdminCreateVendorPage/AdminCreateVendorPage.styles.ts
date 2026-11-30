export const adminCreateVendorPageStyles = {
  root: "mx-auto w-full max-w-4xl space-y-6",
  backLink:
    "inline-flex items-center gap-1.5 text-body-sm font-medium text-ink-muted hover:text-ink",
  header: "space-y-1 border-b border-line pb-4",
  title:
    "font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
  subtitle: "text-body-sm text-ink-muted",
  form: "space-y-6",
  section: "space-y-4 rounded-lg border border-line bg-surface-raised p-5",
  sectionTitle: "font-display text-base font-semibold text-ink",
  sectionHint: "text-caption text-ink-muted",
  gridTwo: "grid grid-cols-1 gap-4 sm:grid-cols-2",
  radioGroup: "grid grid-cols-1 gap-3 sm:grid-cols-2",
  radioLabel:
    "flex cursor-pointer items-start gap-2.5 rounded-md border border-line bg-paper p-3 text-body-sm hover:border-line-strong",
  radioLabelActive:
    "flex cursor-pointer items-start gap-2.5 rounded-md border border-brand bg-brand/5 p-3 text-body-sm",
  radioTextWrap: "block",
  radioTitle: "block font-medium text-ink",
  radioHint: "block text-caption text-ink-muted",
  categoryGrid: "grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3",
  kycPreviewBox:
    "rounded-md border border-line bg-paper p-3 text-body-sm text-ink-muted",
  kycPreviewTitle: "font-medium text-ink",
  kycPreviewList: "mt-1 flex flex-wrap gap-1.5",
  kycBadge:
    "inline-flex items-center rounded bg-surface-raised px-2 py-0.5 text-caption font-medium text-ink",
  mismatchWarning:
    "rounded-md border border-warning bg-warning/10 p-3 text-body-sm text-ink",
  selectInput:
    "flex h-10 w-full rounded-md border border-line bg-paper px-3 py-2 text-body-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand",
  actionsBar: "flex items-center justify-end gap-3 pt-2",
  rootError: "text-body-sm text-danger",
} as const;
