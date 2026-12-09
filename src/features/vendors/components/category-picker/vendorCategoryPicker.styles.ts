export const categoryPickerStyles = {
  root: "min-w-0 overflow-hidden rounded-2xl border border-line-strong bg-surface",
  header: "space-y-3 border-b border-line p-3 sm:p-4",
  headingRow: "flex flex-wrap items-center justify-between gap-2",
  heading:
    "flex min-w-0 items-center gap-2 text-body-sm font-semibold text-ink",
  badge:
    "rounded-full border border-brand/20 bg-brand-subtle px-2.5 py-1 text-caption font-medium text-brand",
  icon: "size-4 shrink-0",
  hint: "text-caption leading-relaxed text-ink-muted",
  search: "relative min-w-0",
  searchIcon:
    "pointer-events-none absolute left-3 top-3.5 size-4 text-ink-faint",
  input: "pl-9 pr-12",
  clear: "absolute right-1 top-0.5 h-10 w-10 max-sm:size-11",
  breadcrumbs: "flex min-w-0 flex-wrap items-center gap-1",
  crumb: "inline-flex min-w-0 max-w-full items-center",
  crumbButton:
    "min-w-0 max-w-full whitespace-normal break-words px-2 text-body-sm text-ink-muted",
  currentCrumb:
    "min-w-0 max-w-full whitespace-normal break-words px-2 text-body-sm text-brand bg-brand-subtle",
  selected: "space-y-2 border-b border-line bg-brand-subtle/30 p-3 sm:p-4",
  selectedGrid: "grid min-w-0 gap-2 sm:grid-cols-2",
  selectedItem:
    "flex min-w-0 items-center gap-2 rounded-xl border border-brand/20 bg-surface p-2",
  selectedText: "min-w-0 flex-1",
  remove: "h-11 w-11 shrink-0",
  image:
    "relative size-10 shrink-0 overflow-hidden rounded-lg bg-paper [&_svg]:size-4 [&_span]:hidden",
  imageFill: "object-cover",
  name: "block break-words text-body-sm font-medium leading-snug text-ink",
  path: "mt-1 block break-words text-caption leading-snug text-ink-muted",
  body: "space-y-3 p-3 sm:p-4",
  grid: "grid min-w-0 gap-3 sm:grid-cols-2",
  card: "min-w-0 overflow-hidden rounded-xl border border-line-strong bg-paper transition-colors hover:border-brand/60",
  checkedCard:
    "min-w-0 overflow-hidden rounded-xl border border-brand bg-brand-subtle/40 transition-colors",
  checkbox: "min-h-20 items-center p-3 max-sm:[&>button]:size-11",
  checkboxLabel: "min-w-0 flex-1",
  identity: "flex min-w-0 items-center gap-3",
  text: "min-w-0 flex-1",
  browse:
    "w-full min-w-0 justify-between rounded-none border-t border-line px-3 text-caption text-brand",
  leaf: "flex min-h-11 items-center border-t border-line px-3 text-caption text-ink-faint",
  empty:
    "rounded-xl border border-dashed border-line-strong p-6 text-center text-body-sm text-ink-muted",
  loading: "py-8 text-center text-body-sm text-ink-muted",
  footer:
    "flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-line bg-paper/40 p-3 sm:px-4",
  count: "text-caption text-ink-muted",
  paging: "flex min-w-0 items-center gap-1",
  pageLabel: "px-1 text-caption text-ink-muted",
} as const;
