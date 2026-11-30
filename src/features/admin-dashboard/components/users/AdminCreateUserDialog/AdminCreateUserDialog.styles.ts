export const adminCreateUserDialogStyles = {
  form: "space-y-4 text-left",
  radioGroup: "grid grid-cols-1 gap-2 sm:grid-cols-2",
  radioLabel:
    "flex cursor-pointer items-start gap-2 rounded-md border border-line bg-paper p-3 text-body-sm hover:border-line-strong",
  radioLabelActive:
    "flex cursor-pointer items-start gap-2 rounded-md border border-brand bg-brand/5 p-3 text-body-sm",
  radioTextWrap: "block",
  radioTitle: "block font-medium text-ink",
  radioHint: "block text-caption text-ink-muted",
  headerActions: "flex justify-end",
  checkboxWrap: "pt-1",
  addressBox: "space-y-3 rounded-md border border-line bg-surface-raised p-3",
  restoreBox:
    "space-y-2 rounded-md border border-warning bg-warning/10 p-3 text-body-sm text-ink",
  rootError: "text-body-sm text-danger",
} as const;
