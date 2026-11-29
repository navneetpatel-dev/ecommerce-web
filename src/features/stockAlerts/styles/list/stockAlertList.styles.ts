export const stockAlertListStyles = {
  list: "divide-y divide-line rounded-md border border-line bg-surface",
  row: "flex flex-wrap items-center justify-between gap-3 p-4",
  text: "min-w-0 flex-1",
  name: "block break-words text-body font-medium text-ink underline-offset-4 hover:underline",
  detail: "block break-words text-body-sm text-ink-muted",
  stop: "min-h-11 shrink-0 sm:min-h-0",
  note: "text-body-sm text-ink-muted",
  error: "text-body-sm text-danger",
  loading: "h-24 w-full rounded-md",
} as const;
