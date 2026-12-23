export const accountMobileMenuStyles = {
  root: "mt-6 mb-8 space-y-5 lg:hidden",
  user: "border border-line bg-surface-raised px-4 py-3 rounded-lg",
  userName:
    "min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate text-body font-medium text-ink",
  userEmail:
    "min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate text-body-sm text-ink-muted",
  group: "space-y-2",
  groupTitle: "text-caption font-semibold text-ink-faint",
  list: "divide-y divide-line border border-line bg-surface rounded-lg",
  link: "flex min-h-11 items-center justify-between gap-3 px-4 py-2.5 text-body-sm text-ink hover:bg-brand-subtle",
  chevron: "size-4 shrink-0 text-ink-faint",
  signOut: "w-full gap-2",
} as const;
