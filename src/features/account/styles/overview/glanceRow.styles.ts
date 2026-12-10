export const glanceRowStyles = {
  row: "flex items-center justify-between gap-4 px-5 py-4 md:px-6 max-sm:gap-2 max-sm:px-4 max-sm:py-2",
  iconGroup: "flex min-w-0 items-center gap-3 max-sm:flex-1",
  icon: "shrink-0 text-ink-muted",
  desktopIcon: "max-sm:hidden",
  mobileIcon: "sm:hidden",
  textContainer: "min-w-0 max-sm:[overflow-wrap:anywhere]",
  label: "text-body text-ink",
  value: "mt-0.5 font-semibold text-[1.25rem] tabular-nums text-ink",
  actionContainer: "flex shrink-0 items-center gap-3 max-sm:w-[4.25rem]",
  detailsButton:
    "h-auto min-h-0 max-h-none max-sm:min-h-11 max-sm:w-full max-sm:justify-start max-sm:gap-1.5 max-sm:border-0 gap-1 px-0 py-0 text-body-sm font-medium text-brand hover:text-brand-hover",
  viewLink:
    "inline-flex items-center gap-1 max-sm:min-h-11 max-sm:w-full max-sm:justify-start max-sm:gap-1.5 max-sm:[&_svg]:size-4 text-body-sm font-medium text-brand hover:text-brand-hover",
} as const;
