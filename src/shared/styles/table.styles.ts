/**
 * Shared dashboard table presentation tokens (desktop tables + mobile cards).
 * Consolidates repeated patterns across admin and vendor data tables.
 */

/** Table section title / heading. */
export const TABLE_TITLE = "mb-4 text-h2 font-semibold text-ink";

/** Responsive mobile card list container (hidden on lg+ where table takes over). */
export const TABLE_CARD_MOBILE_LIST = "space-y-3 lg:hidden";

/** Related page-level actions stay together above search and filter controls. */
export const tablePageHeaderStyles = {
  aboveCardList:
    "max-lg:mb-4 max-lg:flex max-lg:flex-col max-lg:gap-3 lg:contents",
  actions:
    "flex min-w-0 flex-wrap items-center gap-2 max-sm:w-full max-sm:[&>a]:flex-1 max-sm:[&>button]:flex-1 sm:shrink-0 sm:justify-end",
} as const;

/** Shared presentation for records on pages that switch to a table at lg. */
export const tableCardStyles = {
  card: "table-record-card @container/table-card min-w-0 rounded-lg border border-line bg-surface p-3.5 shadow-elevation-1 sm:p-4",
  header:
    "flex min-w-0 flex-wrap items-center justify-between gap-x-2.5 gap-y-1 [overflow-wrap:anywhere]",
  identity:
    "min-w-0 max-w-full flex-auto [overflow-wrap:anywhere] font-medium text-ink",
  headerIdentity: "grid min-h-11 content-center",
  headerStatus: "flex min-h-11 min-w-0 items-center justify-end",
  secondary:
    "mt-1 min-w-0 [overflow-wrap:anywhere] text-body-sm font-normal text-ink-muted",
  fields:
    "grid min-w-0 grid-cols-1 items-start gap-x-4 gap-y-2.5 @min-[15rem]/table-card:grid-cols-2 @min-[36rem]/table-card:grid-cols-3",
  metrics:
    "grid min-w-0 grid-cols-1 gap-x-4 gap-y-2.5 @min-[15rem]/table-card:grid-cols-2 @min-[30rem]/table-card:grid-cols-3",
  section: "mt-2.5 border-t border-line/80 pt-2.5",
  field: "relative min-w-0 [overflow-wrap:anywhere]",
  inlineField: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5",
  statusField: "items-center",
  content: "relative min-w-0",
  cornerActions: "absolute end-0 top-0 empty:hidden",
  headerActions:
    "flex min-w-0 max-w-full flex-wrap items-center justify-end gap-x-1",
  trailingHeaderActions: "ms-auto",
  headerWithActions:
    "grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 text-balance [overflow-wrap:anywhere]",
  expandableHeader: "relative items-start gap-y-1.5",
  headerStatusColumns: "grid-cols-[minmax(0,1fr)_auto_auto]",
  headerActionContents: "contents",
  wide: "col-span-full",
  label: "text-caption font-medium text-ink-muted",
  hiddenLabel: "sr-only",
  value: "min-w-0 [overflow-wrap:anywhere] text-body-sm text-ink",
  metricValue: "font-semibold tabular-nums",
  dangerValue: "text-danger",
  actions:
    "mt-1 flex min-w-0 flex-wrap items-center justify-end gap-2 border-t border-line/80 pt-1 empty:hidden",
  selection: "mb-2 border-b border-line pb-2",
  selectionLabel:
    "flex min-h-11 cursor-pointer items-center gap-2 text-caption font-medium text-ink",
  selected: "bg-brand/5 ring-2 ring-brand/50",
} as const;

/** Empty state container for mobile table views. */
export const TABLE_CARD_MOBILE_EMPTY =
  "rounded-md border border-line bg-surface px-4 py-10 text-center text-ink-muted";

/** Interactive table row hover effect. */
export const TABLE_ROW_INTERACTIVE =
  "border-b border-line/60 hover:bg-brand-subtle/40 transition-colors";

/** Centered empty table cell for desktop tables. */
export const TABLE_CELL_EMPTY = "text-center text-ink-muted";
