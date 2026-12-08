/** One pill for every status: soft fill and matching border, in the tone of its meaning. */
export const statusBadgeStyles = {
  base: "shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-caption font-semibold uppercase tracking-wide",
  tone: {
    success: "border-success/35 bg-success-subtle text-success",
    warning: "border-warning/35 bg-warning-subtle text-warning",
    destructive: "border-danger/35 bg-danger-subtle text-danger",
    brand: "border-brand/35 bg-brand-subtle text-brand",
    tag: "border-line bg-line/50 text-ink-muted",
    secondary: "border-line bg-paper text-ink",
    outline: "border-line text-ink",
  },
} as const;
