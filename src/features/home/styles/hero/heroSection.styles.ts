export const heroSectionStyles = {
  section:
    "storefront-container relative outline-none max-md:!px-0 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset",
  srOnly: "sr-only",
  slideWrapper:
    "relative overflow-hidden min-h-[min(78vh,640px)] md:min-h-[min(82vh,720px)]",
  contentContainer:
    "relative z-10 flex h-full min-h-[min(78vh,640px)] w-full flex-col justify-end px-6 pb-24 pt-16 md:min-h-[min(82vh,720px)] md:justify-center md:px-10 md:pb-24 md:pt-20 lg:px-14",
  motionContainer: "absolute inset-0 will-change-transform",
  innerOverflow: "absolute inset-0 overflow-hidden",
  motionImage: "absolute inset-0",
  mediaCover: "object-cover",
  mediaInset:
    "absolute inset-0 data-[image-state=unavailable]:bg-transparent data-[image-state=unavailable]:text-media-ink/50",
  gradientHorizontal:
    "absolute inset-0 bg-gradient-to-r from-media-scrim/75 via-media-scrim/50 to-media-scrim/25",
  gradientVertical:
    "absolute inset-0 bg-gradient-to-t from-media-scrim/55 via-transparent to-media-scrim/20",
  /** Keep the branded fallback dark enough for the same media copy in either mode. */
  brandedBackdrop:
    "absolute inset-0 bg-linear-to-br from-media-scrim via-[color-mix(in_srgb,var(--brand)_30%,var(--color-media-scrim))] to-media-scrim",
  iconButton:
    "rounded-full border-media-ink/40 bg-media-scrim/55 text-media-ink shadow-elevation-2 backdrop-blur-md hover:border-media-ink/70 hover:bg-media-scrim/70 hover:text-media-ink",
  desktopControls:
    "pointer-events-none absolute inset-y-0 right-0 z-20 hidden items-center pr-4 md:flex lg:pr-8",
  desktopGroup: "pointer-events-auto flex flex-col gap-2",
  mobilePrev: "absolute bottom-5 left-3 z-20 md:hidden",
  mobileNext: "absolute bottom-5 right-3 z-20 md:hidden",
  dots: "absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1 md:flex",
  dotButton:
    "inline-flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
  dot: "h-2 w-2 rounded-full bg-media-ink/50 shadow-elevation-1 transition-all motion-reduce:transition-none",
  dotActive: "w-5 bg-media-ink",
  copyContainer: "max-w-xl",
  eyebrow:
    "text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-media-ink/70",
  headline: "mt-3 font-display leading-[1.05] text-media-ink text-display-lg",
  subheadline: "mt-4 max-w-md text-body-lg text-media-ink/80",
  ctaGroup: "mt-8 flex flex-wrap items-center gap-3",
  primaryCta:
    "inline-flex h-12 items-center gap-2 rounded-full bg-media-ink px-7 text-body font-medium tracking-tight text-media-scrim transition-[transform,background-color] duration-200 hover:bg-media-ink/92 active:scale-[0.98]",
  secondaryCta:
    "inline-flex h-12 items-center rounded-full border border-media-ink/35 px-7 text-body font-medium tracking-tight text-media-ink bg-media-ink/5 backdrop-blur-sm transition-[transform,background-color,border-color] duration-200 hover:border-media-ink/55 hover:bg-media-ink/12 active:scale-[0.98]",
} as const;
