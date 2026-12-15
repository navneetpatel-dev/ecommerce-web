export const appearanceSettingsStyles = {
  section: "space-y-5",
  heading: "font-display text-h1 font-semibold text-ink",
  description: "mt-1 text-body text-ink-muted",
  form: "space-y-4",
  controls: "grid min-w-0 gap-4 sm:grid-cols-2 disabled:opacity-80",
  field: "grid min-w-0 gap-1.5 text-body-sm font-medium text-ink",
  preview:
    "overflow-hidden rounded-card border border-line bg-paper p-4 text-ink sm:p-5",
  previewHeading: "font-display text-h3 font-semibold",
  previewCaption: "mt-1 text-body-sm text-ink-muted",
  previewCard:
    "mt-4 space-y-3 rounded-card border border-line bg-surface p-3 sm:p-4",
  previewRow: "flex flex-wrap items-center justify-between gap-2",
  selected:
    "rounded-md bg-brand-subtle px-2 py-1 text-body-sm font-medium text-brand",
  badge:
    "rounded-full bg-success-subtle px-2 py-1 text-caption font-medium text-success",
  primary:
    "inline-flex rounded-md bg-brand px-3 py-2 text-body-sm font-medium text-on-brand",
  response: "mt-2 text-body-sm text-ink-muted",
  error: "mt-2 text-body-sm text-danger",
  skeleton: "h-52 rounded-card",
} as const;
