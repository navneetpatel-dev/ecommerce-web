/** One pill for every status: soft fill and matching border, in the tone of its meaning. */
export const statusBadgeStyles = {
  base: "shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-caption font-semibold leading-5",
  /** Enum words read as a sentence-case label; the text itself is untouched. */
  sentence: "inline-block lowercase first-letter:uppercase",
  tone: {
    success: "border-transparent bg-success-subtle text-success",
    warning: "border-transparent bg-warning-subtle text-warning",
    destructive: "border-transparent bg-danger-subtle text-danger",
    brand: "border-transparent bg-brand-subtle text-brand",
    tag: "border-transparent bg-line/60 text-ink-muted",
    secondary: "border-line bg-paper text-ink",
    outline: "border-line text-ink",
  },
} as const;
