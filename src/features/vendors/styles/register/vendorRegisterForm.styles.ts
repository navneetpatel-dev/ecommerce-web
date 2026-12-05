export const vendorRegisterFormStyles = {
  pageWrapper: "relative",
  pageGlow:
    "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_color-mix(in_srgb,var(--brand)_12%,transparent),transparent_55%)]",
  container: "storefront-container relative py-8 md:py-12",
  layoutGrid:
    "mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[340px_1fr] lg:items-start",
  sidebar: "space-y-4 lg:sticky lg:top-24",
  sidebarHeader: "space-y-2",
  eyebrow: "text-caption font-semibold uppercase tracking-[0.14em] text-brand",
  sidebarTitle:
    "font-display text-[1.625rem] font-semibold leading-tight tracking-tight text-ink",
  sidebarBody: "text-body-sm leading-relaxed text-ink-muted",
  sidebarCard: "border-line bg-surface p-5 space-y-4 shadow-elevation-1",
  sidebarSectionLabel:
    "text-caption font-semibold uppercase tracking-[0.12em] text-ink-faint",
  stepsList: "space-y-3.5",
  stepItem: "flex items-start gap-3",
  stepIconBox:
    "flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-brand/25 bg-brand-subtle text-brand",
  stepText: "space-y-0.5",
  stepTitle: "text-body-sm font-semibold text-ink",
  stepBody: "text-caption leading-relaxed text-ink-muted",
  checklist: "space-y-2.5",
  checklistItem: "flex items-center gap-2.5",
  checklistDot:
    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-ink-faint",
  checklistDotDone: "border-success bg-success-subtle text-success",
  checklistLabel: "text-body-sm text-ink-muted",
  checklistLabelDone: "text-body-sm font-medium text-ink",
  sidebarHelp: "border-t border-line/70 pt-3 text-caption text-ink-muted",
  sidebarLink:
    "font-medium text-brand underline-offset-4 hover:text-brand-hover hover:underline",

  formColumn: "min-w-0 space-y-4",
  authNoticeCard:
    "flex flex-col gap-3 rounded-lg border border-brand/30 bg-brand-subtle/40 p-4 sm:flex-row sm:items-center sm:justify-between",
  authNoticeText: "space-y-0.5",
  authNoticeTitle: "text-body-sm font-semibold text-ink",
  authNoticeBody: "text-caption text-ink-muted",
  authNoticeActions: "flex flex-wrap items-center gap-2 shrink-0",

  mainCard: "border-line bg-surface shadow-elevation-1",
  cardHeader: "border-b border-line/70 pb-5",
  cardTitle:
    "font-display text-[1.75rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2rem]",
  cardContent: "pt-6",
  auxError: "text-body-sm text-danger",
  submitHint: "w-full sm:w-fit",
  businessNameFrame: "sm:col-span-2",
  selectTriggerError: "border-danger",
  categoryList: "max-h-48 space-y-2 overflow-y-auto rounded-md border p-3",
  borderDanger: "border-danger",
  borderLine: "border-line",
  requiredDocsCard: "space-y-2 rounded-md border border-line bg-paper/50 p-4",
  requiredDocsTitle: "text-[0.875rem] font-medium text-ink",
  requiredDocsList: "list-disc space-y-1 pl-5 text-body-sm text-ink-muted",
  nameWarning:
    "rounded-sm bg-warning-subtle px-3 py-2 text-body-sm text-warning sm:col-span-2",
} as const;
