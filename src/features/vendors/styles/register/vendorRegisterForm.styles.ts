export const vendorRegisterFormStyles = {
  container: "mx-auto max-w-2xl px-4 py-8",
  cardTitle:
    "font-display text-[1.75rem] font-semibold leading-none tracking-tight",
  auxError: "text-body-sm text-danger",
  submitHint: "w-full sm:w-fit",
  businessNameFrame: "sm:col-span-2",
  selectTriggerError: "border-danger",
  categoryList: "max-h-48 space-y-2 overflow-y-auto rounded-md border p-3",
  borderDanger: "border-danger",
  borderLine: "border-line",
  requiredDocsCard: "space-y-2 rounded-md border border-line bg-paper/40 p-3",
  requiredDocsTitle: "text-[0.875rem] font-medium text-ink",
  requiredDocsList: "list-disc space-y-1 pl-5 text-body-sm text-ink-muted",
  nameWarning:
    "rounded-sm bg-warning-subtle px-3 py-2 text-body-sm text-warning sm:col-span-2",
} as const;
