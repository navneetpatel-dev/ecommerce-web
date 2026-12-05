import { adminCreationDialogStyles as shared } from "../../../styles/shared/adminCreationDialog.styles";
export const adminCreateVendorPageStyles = {
  ...shared,
  kycPreviewBox:
    "rounded-xl border border-line bg-paper p-3 text-body-sm text-ink-muted",
  kycPreviewTitle: "font-medium text-ink",
  kycPreviewList: "mt-2 flex flex-wrap gap-2",
  kycBadge:
    "inline-flex items-center rounded-full border border-brand/25 bg-brand-subtle px-3 py-1 text-caption font-medium text-brand",
  mismatchWarning:
    "rounded-xl border border-warning bg-warning/10 p-3 text-body-sm text-ink",
  selectContent:
    "w-[var(--radix-select-trigger-width)] max-w-[var(--radix-select-content-available-width)] max-h-[min(20rem,var(--radix-select-content-available-height))]",
  selectItem:
    "h-auto min-h-9 whitespace-normal py-2 pr-8 [&>span:first-child]:min-w-0 [&>span:first-child]:break-words",
  actionsBar: "flex items-center justify-end gap-3 pt-2",
  rootError: shared.error,
} as const;
