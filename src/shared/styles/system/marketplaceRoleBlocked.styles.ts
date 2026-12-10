export const marketplaceRoleBlockedStyles = {
  root: "relative flex min-h-dvh flex-col items-center justify-center bg-paper px-4 py-12",
  glow: "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_color-mix(in_srgb,var(--brand)_14%,transparent),transparent_55%)]",
  container: "relative z-10 w-full max-w-xl space-y-6",
  brandRow: "flex justify-center",
  brandTitle:
    "font-wordmark text-[1.75rem] font-semibold tracking-tight text-brand",
  card: "border-line bg-surface shadow-elevation-2",
  cardHeader: "space-y-4 border-b border-line/70 pb-5",
  badgeRow: "flex items-center gap-3",
  iconBox:
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-brand/25 bg-brand-subtle text-brand",
  eyebrow: "text-caption font-semibold uppercase tracking-[0.14em] text-brand",
  title:
    "font-display text-[1.625rem] font-semibold leading-tight tracking-tight text-ink sm:text-[1.875rem]",
  cardContent: "space-y-5 pt-5",
  body: "text-body leading-relaxed text-ink-muted",
  accountBox:
    "flex flex-col gap-1.5 rounded-md border border-line bg-paper/60 p-4 sm:flex-row sm:items-center sm:justify-between",
  accountIdentity: "min-w-0 space-y-0.5",
  accountName: "truncate text-body-sm font-semibold text-ink",
  accountEmail: "truncate text-caption text-ink-muted",
  rolePill:
    "inline-flex w-fit shrink-0 items-center rounded-full border border-brand/30 bg-brand-subtle px-3 py-0.5 text-caption font-semibold text-brand",
  actionsStack: "space-y-4 pt-1",
  primaryAction: "w-full",
  dividerRow: "relative flex items-center py-1",
  dividerLine: "w-full border-t border-line/70",
  dividerText: "mx-auto shrink-0 bg-surface px-3 text-caption text-ink-faint",
  secondaryGrid: "grid grid-cols-1 gap-2.5 sm:grid-cols-2",
  secondaryAction: "w-full",
  footnote: "text-center text-caption text-ink-faint",
} as const;
