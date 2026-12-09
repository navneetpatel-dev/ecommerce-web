import { HOVER_ON_SURFACE } from "@/shared/styles/interaction.styles";

export const contentDocStyles = {
  pageWrapper: "relative",
  pageGlow:
    "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_color-mix(in_srgb,var(--brand)_12%,transparent),transparent_55%)]",
  pageContainer: "storefront-container relative py-8 md:py-12",
  docInner: "mx-auto max-w-4xl space-y-8",
  docHeader: "space-y-3 border-b border-line pb-6",
  eyebrow: "text-caption font-semibold uppercase tracking-[0.14em] text-brand",
  h1: "font-display text-[1.875rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.375rem]",
  leadText: "max-w-[65ch] text-body-lg leading-relaxed text-ink-muted",
  metaRow: "flex flex-wrap items-center gap-3 pt-1 text-body-sm text-ink-faint",
  metaPill:
    "inline-flex items-center rounded-full border border-line bg-surface px-3 py-0.5 text-caption font-medium text-ink-muted",

  // About page
  pillarsGrid: "grid grid-cols-1 gap-4 md:grid-cols-3",
  pillarCard: "border-line bg-surface p-6 space-y-3 shadow-elevation-1",
  pillarIconBox:
    "flex h-10 w-10 items-center justify-center rounded-md border border-brand/25 bg-brand-subtle text-brand",
  pillarTitle: "text-body font-semibold text-ink",
  pillarBody: "text-body-sm leading-relaxed text-ink-muted",
  storyCard: "border-line bg-surface p-6 sm:p-8 space-y-5 shadow-elevation-1",
  ctaRow: "flex flex-wrap items-center gap-3 pt-2",

  // Legal 2-column layout (Privacy / Terms)
  legalGrid: "grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr] lg:items-start",
  tocCard: "border-line bg-surface/80 p-4 space-y-3 lg:sticky lg:top-24",
  tocTitle:
    "text-caption font-semibold uppercase tracking-[0.12em] text-ink-faint",
  tocList: "space-y-1.5",
  tocLink: `block rounded-sm px-2 py-1 max-sm:flex max-sm:min-h-11 max-sm:items-center text-body-sm text-ink-muted transition-colors ${HOVER_ON_SURFACE}`,
  legalDocCard:
    "border-line bg-surface p-6 sm:p-8 space-y-8 shadow-elevation-1",
  legalSection: "scroll-mt-24 space-y-2.5",
  legalSectionTitle:
    "flex items-center gap-2.5 text-[1.125rem] font-semibold text-ink",
  sectionIndex:
    "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-brand/30 bg-brand-subtle text-caption font-semibold text-brand",
  legalBody: "max-w-[65ch] text-body leading-relaxed text-ink-muted",
  legalList: "list-disc space-y-1.5 pl-5 text-body text-ink-muted",
  calloutBox:
    "rounded-md border border-line bg-paper/60 p-4 text-body-sm leading-relaxed text-ink-muted",
  inlineLink:
    "font-medium text-brand underline-offset-4 transition-colors hover:text-brand-hover hover:underline",

  // Shared / legacy classes kept for ReturnsView & BlogDetailView
  proseContainer: "max-w-[65ch] mx-auto px-4 py-10 space-y-5",
  proseContainerSpaced: "max-w-[65ch] mx-auto px-4 py-10 space-y-6",
  returnsContainer: "mx-auto max-w-[720px] space-y-6 px-4 py-10",
  blogArticleContainer: "mx-auto max-w-[65ch] px-4 py-10",
  h1Display: "font-display text-[1.75rem] font-semibold text-ink",
  h2: "text-[1.125rem] font-semibold text-ink",
  bodyText: "text-body text-ink-muted",
  orderedList: "list-decimal space-y-2 pl-5 text-body text-ink-muted",
  actionsRow: "flex flex-wrap gap-3",
  blogMeta: "mt-2 text-body-sm text-ink-muted",
  blogExcerpt: "mt-4 text-body text-ink-muted",
  blogBody: "mt-6 text-body leading-relaxed text-ink",
} as const;
