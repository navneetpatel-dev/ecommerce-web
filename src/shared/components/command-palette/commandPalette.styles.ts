export const commandPaletteStyles = {
  backdrop:
    "fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-[env(safe-area-inset-top,0px)] backdrop-blur-sm animate-in fade-in duration-150 sm:p-4 sm:pt-[12vh]",
  panel:
    "w-full max-w-xl overflow-hidden max-sm:flex max-sm:max-h-[calc(var(--visible-viewport-height,100dvh)-env(safe-area-inset-top,0px))] max-sm:flex-col bg-surface shadow-elevation-3 animate-in zoom-in-95 duration-150 sm:rounded-2xl sm:border sm:border-line",
  list: "max-h-80 space-y-1 overflow-y-auto p-2 max-sm:min-h-0 max-sm:overscroll-contain",
  title: "min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate",
} as const;
