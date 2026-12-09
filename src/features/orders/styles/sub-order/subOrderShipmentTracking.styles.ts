import { TEXT_DANGER_SM } from "@/shared/styles/common.styles";

export const subOrderShipmentTrackingStyles = {
  root: "mt-4 border-t border-dashed border-line pt-4",
  eyebrow: "mb-2",
  carrier: "text-body text-ink",
  trackingRow: "flex items-center gap-1 max-sm:flex-wrap",
  trackingNumber:
    "mt-0.5 min-w-0 max-sm:[overflow-wrap:anywhere] font-mono text-body-sm text-ink-muted",
  statusWrapper: "mt-2",
  bannerNotice:
    "mt-2 rounded-md border border-line bg-surface-muted px-3 py-2 text-body-sm text-ink",
  warningNotice:
    "rounded-md border border-line bg-surface-muted px-3 py-2 text-body-sm text-warning",
  warningNoticeWithMargin:
    "mt-2 rounded-md border border-line bg-surface-muted px-3 py-2 text-body-sm text-warning",
  codAmount: "mt-2 text-body-sm text-ink-muted",
  attemptsList: "mt-2 space-y-1.5",
  viewPhotoLink:
    "ml-2 max-sm:inline-flex max-sm:min-h-11 max-sm:items-center font-medium text-brand hover:underline",
  failedContainer: "mt-2 space-y-2",
  errorMessage: TEXT_DANGER_SM,
} as const;
