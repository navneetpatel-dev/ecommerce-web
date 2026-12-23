/**
 * Fill/stroke tokens for the inline `ErrorIllustration` SVG (Rule 5). Every
 * colour is a palette token, so the artwork re-colours with light/dark themes.
 * Stroke widths and caps live on the SVG elements as attributes.
 */
export const errorIllustrationStyles = {
  root: "h-auto w-full overflow-visible",
  /** Size on a quiet full-page message. */
  page: "mx-auto mb-2 w-44 xs:w-52 sm:w-60",
  /** Size above an empty list or table. */
  empty: "mx-auto mb-4 w-36 sm:w-44",
  figure: "motion-safe:animate-float",
  disc: "fill-brand/15",
  orbit: "fill-none stroke-line",
  floorShadow:
    "fill-line/60 origin-center [transform-box:fill-box] motion-safe:animate-float-shadow",
  sparkle: "fill-brand",
  dot: "fill-brand/50",
  dotMuted: "fill-line-strong/60",
  surface: "fill-surface stroke-ink",
  band: "fill-brand/15",
  inner: "fill-line/70 stroke-ink",
  line: "fill-none stroke-ink",
  inkFill: "fill-ink",
  badge: "fill-accent stroke-paper",
  badgeOk: "fill-success stroke-paper",
  badgeBrand: "fill-brand stroke-paper",
  awning: "fill-brand/25 stroke-ink",
  envelope: "fill-brand-subtle stroke-ink",
  gear: "origin-center [transform-box:fill-box] motion-safe:animate-[spin_14s_linear_infinite]",
  gearTeeth: "fill-none stroke-ink",
  gearBody: "fill-brand-subtle stroke-ink",
  cone: "fill-accent/80 stroke-ink",
  coneStripe: "fill-none stroke-surface",
  tileBack: "fill-brand-subtle stroke-line-strong",
  tile: "fill-surface stroke-ink",
  tileIcon: "text-brand",
  badgeMark: "fill-none stroke-surface",
  badgeDot: "fill-surface",
  brandLine: "fill-none stroke-brand",
  brandFill: "fill-brand",
  socket: "fill-surface stroke-ink-faint",
} as const;
