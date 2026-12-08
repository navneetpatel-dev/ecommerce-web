export const profileCardStyles = {
  card: "relative border border-line bg-surface p-6 shadow-elevation-1 md:p-8",
  topAccentBar:
    "pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brand/70 via-brand/30 to-transparent",
  contentWrapper: "flex flex-col gap-6 sm:flex-row sm:items-center",
  avatarContainer: "relative flex shrink-0 flex-col items-center gap-2.5",
  avatarButton:
    "group relative size-24 cursor-pointer min-h-0 max-h-none rounded-full !p-0 hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
  avatar:
    "size-24 border border-line text-[1.25rem] font-semibold text-ink ring-2 ring-transparent transition-all group-hover:border-brand/60 group-hover:ring-brand/30",
  avatarFallback: "bg-brand-subtle text-ink",
  avatarHoverOverlay:
    "pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-full bg-black/55 text-white opacity-0 backdrop-blur-[1px] transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100",
  avatarHoverText: "text-[11px] font-semibold leading-none tracking-wide",
  changePhotoButton:
    "h-8 min-h-8 max-h-8 w-auto gap-1.5 rounded-lg px-3 sm:px-3 text-caption sm:text-caption font-medium text-ink-muted hover:border-brand/50 hover:text-ink [&_svg]:!size-3.5",
  fileInput: "sr-only",
  detailsWrapper: "min-w-0",
  nameHeading:
    "mt-1.5 font-display text-ink leading-[1.1] tracking-tight [font-size:var(--text-display-sm)]",
  emailRow: "mt-2 flex flex-wrap items-center gap-2",
  emailText: "text-body text-ink-muted",
  memberSinceNotice: "mt-2 text-body-sm text-ink-faint",
  uploadHint: "mt-3 text-body-sm text-info",
} as const;
