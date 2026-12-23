export const dialogStyles = {
  overlay:
    "fixed inset-0 z-50 animate-fade-in bg-overlay data-[state=closed]:pointer-events-none data-[state=closed]:animate-fade-out",
  closeButtonWrap: "flex shrink-0 items-center justify-end",
  closeButtonWrapFullscreen: "fixed right-3 top-3 z-[60]",
  closeButtonWrapDefault: "px-3 pt-3 pb-0",
  closeButtonWrapCorner:
    "absolute right-[calc(0.75rem+env(safe-area-inset-right,0px))] top-[calc(0.875rem+env(safe-area-inset-top,0px))] z-20 sm:right-3 sm:top-3.5",
  /* Radix unmounts on this wrapper's animation, so it holds while the panel inside leaves. */
  portalWrap:
    "fixed inset-0 z-50 pointer-events-none has-[>[data-state=closed]]:animate-overlay-hold",
  portalWrapFullscreen: "p-0",
  portalWrapDefault:
    "flex items-center justify-center p-4 max-sm:px-[max(0.5rem,env(safe-area-inset-left,0px),env(safe-area-inset-right,0px))]",
  contentBase:
    "pointer-events-auto overscroll-contain outline-none animate-scale-in flex flex-col data-[state=closed]:pointer-events-none data-[state=closed]:animate-scale-out",
  contentFullscreen:
    "fixed inset-0 flex h-[100dvh] w-full max-h-none max-w-none flex-col overflow-hidden border-0 bg-transparent p-0 shadow-none rounded-none",
  contentDefault:
    "relative w-full max-w-xl max-h-[min(calc(100dvh-2rem),52rem)] overflow-hidden border border-line bg-surface shadow-elevation-3 rounded-2xl",
  bodyBase:
    "dialog-body min-h-0 flex-1 flex flex-col overflow-y-auto overscroll-contain [--dialog-pad:0px]",
  // No bottom padding: a dialog with an action row pins it to the bottom edge (see `.dialog-body`
  // in globals.css); one without gets the bottom padding back from the same stylesheet.
  bodyPadding:
    "px-4 sm:px-7 gap-5 sm:gap-6 [--dialog-pad:1rem] sm:[--dialog-pad:1.75rem]",
  header: "flex flex-col space-y-1.5 text-left",
  footer: "dialog-footer",
  title: "text-h2 font-semibold leading-tight tracking-tight",
  description: "text-body-sm text-ink-muted",
} as const;
