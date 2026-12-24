export const authPageShellStyles = {
  root: "relative isolate min-h-[100dvh] overflow-x-clip bg-paper",
  bgGradient1: "hidden",
  bgGradient2: "hidden",
  bgGradient3: "hidden",
  topBar:
    "absolute inset-x-0 top-0 z-10 h-[calc(3.5rem+env(safe-area-inset-top,0px))] pt-[env(safe-area-inset-top,0px)] lg:h-[calc(72px+env(safe-area-inset-top,0px))]",
  topBarContainer: "storefront-container flex h-full items-center",
  brandLink:
    "min-w-0 shrink truncate font-wordmark text-[1.25rem] font-semibold leading-none text-brand sm:text-[1.5rem] lg:text-[1.625rem] xl:text-h1 max-sm:py-3",
  layoutGrid:
    "relative grid min-h-[100dvh] w-full lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.95fr)] lg:gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(22rem,0.95fr)] xl:gap-10 2xl:gap-14",
  brandAside:
    "relative hidden min-w-0 overflow-y-auto max-sm:order-2 max-sm:flex max-sm:overflow-visible lg:sticky lg:top-0 lg:flex lg:h-[100dvh]",
  brandContent:
    "relative z-[1] flex min-h-[100dvh] w-full flex-col justify-between px-10 pb-10 pt-[calc(72px+env(safe-area-inset-top,0px))] max-sm:min-h-0 max-sm:px-4 max-sm:pb-36 max-sm:pt-6 2xl:px-16 2xl:pb-12",
  brandBlock:
    "my-auto max-w-[min(36rem,60%)] max-sm:max-w-none space-y-6 max-sm:space-y-4 2xl:max-w-2xl 2xl:space-y-7",
  brandTextStack: "space-y-4",
  brandEyebrow: "text-caption font-semibold text-brand",
  brandHeadline:
    "font-display text-[clamp(1.75rem,3.2vw,3.5rem)] leading-[1.08] tracking-tight text-ink",
  brandBody: "max-w-md text-body-lg leading-relaxed text-ink-muted 2xl:text-h3",
  brandFeatures: "max-w-md",
  brandFooter: "mt-8 text-body-sm text-ink-faint",
  mainCol:
    "relative flex min-h-[100dvh] max-sm:min-h-0 min-w-0 flex-col items-center justify-center px-4 py-8 pt-16 max-sm:pt-[calc(4rem+env(safe-area-inset-top,0px))] outline-none sm:px-6 md:px-8 lg:px-10 lg:py-12 lg:pt-[calc(72px+env(safe-area-inset-top,0px))] 2xl:px-14",
  ambientBlob: "hidden",
  formWrapper:
    "relative w-full max-w-[min(100%,28rem)] xl:max-w-[min(100%,26rem)] 2xl:max-w-[min(100%,28rem)]",
  formAnimation: "relative motion-safe:animate-[auth-rise_420ms_ease-out_both]",
  formGlow: "hidden",
} as const;
