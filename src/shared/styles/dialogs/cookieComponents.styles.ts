export const cookieBannerStyles = {
  wrapper:
    "fixed max-sm:relative max-sm:inset-x-auto bottom-0 left-[env(safe-area-inset-left,0px)] right-[env(safe-area-inset-right,0px)] z-[45] max-sm:z-auto pb-[env(safe-area-inset-bottom,0px)] max-sm:pb-0 animate-slide-in-bottom",
  banner:
    "relative flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 max-sm:px-[max(1rem,env(safe-area-inset-left,0px),env(safe-area-inset-right,0px))] bg-surface-raised border-t border-line shadow-elevation-3",
  text: "text-body-sm text-ink-muted flex-1 pr-12 sm:pr-0",
  actions:
    "flex items-center gap-2 shrink-0 max-sm:flex-wrap max-sm:[&_button]:whitespace-normal max-sm:[&_button]:h-auto max-sm:[&_button]:min-h-11 max-sm:[&_button]:max-h-none",
  prefLink: "text-body-sm",
  dismissButton: "absolute top-2 right-2 sm:hidden",
} as const;

export const cookiePreferencesDialogStyles = {
  stack: "space-y-4",
  itemRow:
    "flex items-start justify-between gap-4 min-w-0 border-b border-line/60 py-3 last:border-b-0",
  title: "text-body font-medium text-ink",
  description: "mt-1 text-body-sm text-ink-muted",
} as const;
