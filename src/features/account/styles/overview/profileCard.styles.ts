export const profileCardStyles = {
  card: "relative border border-line bg-surface p-4 shadow-elevation-1 sm:p-6 md:p-8",
  topAccentBar:
    "pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brand/70 via-brand/30 to-transparent",
  contentWrapper:
    "grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2 sm:flex sm:items-center sm:gap-6",
  avatarContainer:
    "contents sm:relative sm:flex sm:shrink-0 sm:flex-col sm:items-center sm:gap-2.5",
  avatarButton:
    "group relative max-sm:col-start-1 max-sm:row-start-1 size-16 self-center sm:size-24 cursor-pointer min-h-0 max-h-none rounded-full !p-0 hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
  avatar:
    "size-16 sm:size-24 border border-line text-[1.25rem] font-semibold text-ink ring-2 ring-transparent transition-all group-hover:border-brand/60 group-hover:ring-brand/30",
  avatarFallback: "bg-brand-subtle text-ink",
  avatarHoverOverlay:
    "pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-full bg-media-scrim/55 text-media-ink opacity-0 backdrop-blur-[1px] transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100",
  avatarHoverText: "text-[11px] font-semibold leading-none tracking-wide",
  changePhotoButton:
    "h-8 min-h-8 max-h-8 max-sm:h-11 max-sm:min-h-11 max-sm:max-h-11 max-sm:col-span-2 max-sm:row-start-2 max-sm:mt-1 justify-self-start w-auto gap-1.5 rounded-lg px-3 sm:px-3 text-caption sm:text-caption font-medium text-ink-muted hover:border-brand/50 hover:text-ink [&_svg]:!size-3.5",
  fileInput: "sr-only",
  detailsWrapper: "contents sm:block sm:min-w-0",
  identityHeading:
    "max-sm:col-start-2 max-sm:row-start-1 max-sm:self-center min-w-0",
  profileEyebrow: "max-sm:leading-none",
  uploadFeedback: "max-sm:col-span-2 max-sm:row-start-3 max-sm:min-w-0",
  nameHeading:
    "mt-1.5 max-sm:[overflow-wrap:anywhere] font-display text-ink leading-[1.1] tracking-tight [font-size:var(--text-h2)] sm:[font-size:var(--text-display-sm)]",
  emailRow:
    "col-span-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 max-sm:mt-1 max-sm:border-t max-sm:border-line max-sm:pt-3 sm:mt-2 sm:gap-2",
  emailText: "min-w-0 max-sm:[overflow-wrap:anywhere] text-body text-ink-muted",
  memberSinceNotice: "col-span-2 sm:mt-2 text-body-sm text-ink-faint",
  uploadHint: "text-body-sm text-ink-muted sm:mt-3 sm:text-info",
} as const;
