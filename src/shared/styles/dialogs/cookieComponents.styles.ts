export const cookieBannerStyles = {
  wrapper:
    "fixed bottom-0 left-[env(safe-area-inset-left,0px)] right-[env(safe-area-inset-right,0px)] z-[45] pb-[env(safe-area-inset-bottom,0px)] animate-slide-in-bottom",
  banner:
    "relative flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 bg-surface-raised border-t border-line shadow-elevation-3",
  text: "text-body-sm text-ink-muted flex-1 pr-6 sm:pr-0",
  actions: "flex items-center gap-2 shrink-0",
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
