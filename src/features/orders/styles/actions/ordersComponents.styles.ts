import { HOVER_ON_SURFACE } from "@/shared/styles/interaction.styles";

export const ordersComponentsStyles = {
  // OrderReturnStatusBanner
  bannerWrapper: "flex flex-wrap gap-2",

  // BuyAgainButton
  buyAgainWrapper: "space-y-1.5",
  buyAgainSummary: "text-body-sm text-ink-muted",

  // OrderCancelAction
  payNowButton: "w-full",
  cancelButton: "w-full border-danger/40 text-danger hover:bg-danger-subtle",
  cancelSuccess: "text-body-sm text-success",
  cancelError: "text-body-sm text-danger",

  // OrderMoneyBreakdown
  defaultDl: "space-y-2.5 text-[0.875rem]",
  row: "flex items-center justify-between gap-4",
  rowSuccess: "flex items-center justify-between gap-4 text-success",
  rowTotal: "flex items-end justify-between gap-4 border-t border-line pt-3",
  label: "text-ink-muted",
  value: "tabular-nums text-ink",
  valueTabular: "tabular-nums",
  totalLabel:
    "text-body-sm font-semibold uppercase tracking-[0.08em] text-brand",
  totalValue:
    "font-semibold text-[1.25rem] leading-none tabular-nums text-brand",

  // OrderPaymentSummary
  paymentWrapper: "space-y-2 text-[0.875rem]",
  paymentTitle: "font-medium text-ink",
  paymentMuted: "text-ink-muted",
  paymentWarning: "text-body-sm leading-relaxed text-warning-foreground",
  cashbackPending: "mt-3 text-body-sm text-brand",
  cashbackCredited: "mt-3 text-body-sm text-success",

  // TrackingForm
  searchCard: "border-line bg-surface shadow-elevation-1",
  searchCardContent: "p-4 sm:p-6",
  formRoot: "space-y-3",
  formRow: "flex flex-col gap-2.5 sm:flex-row sm:items-center",
  inputWrap: "relative min-w-0 flex-1",
  inputIcon:
    "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint",
  inputWithIcon:
    "pl-9 pr-9 max-sm:pr-14 font-mono text-[0.9375rem] max-sm:text-[1rem]",
  clearButton: `absolute right-2 top-1/2 flex h-7 w-7 max-sm:right-1 max-sm:size-11 -translate-y-1/2 items-center justify-center rounded-sm text-ink-faint transition-colors ${HOVER_ON_SURFACE}`,
  buttonShrink: "w-full shrink-0 sm:w-auto sm:min-w-[7.5rem]",
  formHelperRow:
    "flex flex-wrap items-center justify-between gap-2 text-body-sm text-ink-muted",
  formHelperLink:
    "max-sm:inline-flex max-sm:min-h-11 max-sm:items-center font-medium text-brand underline-offset-4 transition-colors hover:text-brand-hover hover:underline",

  // TrackingTimeline
  timelineWrap: "space-y-4",
  timelineSteps: "grid grid-cols-1 gap-3 sm:grid-cols-5 sm:gap-2",
  timelineStep:
    "relative flex items-start gap-3 sm:flex-col sm:items-center sm:text-center",
  timelineDotBase:
    "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-caption font-semibold transition-colors",
  timelineDotDone: "border-success bg-success-subtle text-success",
  timelineDotActive:
    "border-brand bg-brand-subtle text-brand ring-4 ring-brand/15",
  timelineDotFailed:
    "border-danger bg-danger-subtle text-danger ring-4 ring-danger/15",
  timelineDotUpcoming: "border-line bg-paper text-ink-faint",
  timelineLabel: "text-[0.8125rem] font-medium text-ink",
  timelineLabelMuted: "text-[0.8125rem] text-ink-faint",
  timelineConnector:
    "hidden sm:block absolute left-[calc(50%+1.25rem)] right-[calc(-50%+1.25rem)] top-4 h-px bg-line",
  timelineConnectorDone: "bg-success",
  exceptionBanner:
    "flex items-start gap-3 rounded-md border border-warning/30 bg-warning-subtle px-3.5 py-2.5 text-body-sm text-warning",
  exceptionBannerDanger:
    "flex items-start gap-3 rounded-md border border-danger/30 bg-danger-subtle px-3.5 py-2.5 text-body-sm text-danger",
  exceptionBannerSuccess:
    "flex items-start gap-3 rounded-md border border-success/30 bg-success-subtle px-3.5 py-2.5 text-body-sm text-success",

  // TrackingResult
  resultCard: "border-line bg-surface shadow-elevation-1",
  resultHeader:
    "flex flex-col gap-3 border-b border-line/70 pb-4 sm:flex-row sm:items-center sm:justify-between",
  resultHeaderLeft: "space-y-1.5",
  resultMetaRow:
    "flex min-w-0 flex-wrap items-center gap-2.5 max-sm:[overflow-wrap:anywhere]",
  trackingCode: "font-mono text-body font-semibold text-ink",
  liveRefreshPill:
    "inline-flex items-center gap-1.5 rounded-full border border-line bg-paper/70 px-2.5 py-0.5 text-caption text-ink-muted",
  livePulseDot: "h-1.5 w-1.5 rounded-full bg-success",
  resultContent: "space-y-6 pt-5",
  metaGrid:
    "grid grid-cols-1 gap-3 rounded-md border border-line bg-paper/50 p-4 sm:grid-cols-2 lg:grid-cols-3",
  metaItem: "space-y-1",
  metaLabel: "text-caption font-medium uppercase tracking-wider text-ink-faint",
  metaValue: "text-body-sm font-medium text-ink",
  rescheduleBox:
    "space-y-3 rounded-md border border-brand/30 bg-brand-subtle/40 p-4",
  guestSignInPrompt:
    "flex flex-col gap-3 rounded-md border border-line bg-paper/60 p-4 sm:flex-row sm:items-center sm:justify-between",
  carrierRow: "flex items-center gap-2",
  carrierText: "text-body-sm text-ink-muted",
  updateText: "text-body text-ink-muted",
  detailText: "text-body-sm text-ink-muted",
  codText: "text-body-sm font-medium text-ink",
  failureNote:
    "rounded-md border border-warning/30 bg-warning-subtle px-3 py-2 text-body-sm text-warning",

  // TrackingEmptyState
  emptyGrid: "grid grid-cols-1 gap-4 sm:grid-cols-3",
  emptyCard: "border-line bg-surface/80 p-5 space-y-2",
  emptyIconBox:
    "flex h-9 w-9 items-center justify-center rounded-md border border-brand/25 bg-brand-subtle text-brand",
  emptyCardTitle: "text-body font-semibold text-ink",
  emptyCardBody: "text-body-sm leading-relaxed text-ink-muted",
} as const;
