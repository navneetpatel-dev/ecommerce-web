export const authPageShellStyles = {
  root: "relative isolate min-h-[100dvh] overflow-x-clip bg-paper",
  bgGradient1:
    "pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,color-mix(in_srgb,var(--brand-subtle)_55%,transparent),transparent_62%),radial-gradient(ellipse_80%_60%_at_100%_100%,color-mix(in_srgb,var(--accent-subtle)_40%,transparent),transparent_58%)]",
  bgGradient2:
    "pointer-events-none fixed bottom-[12%] left-[8%] h-64 w-64 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_70%)]",
  bgGradient3:
    "pointer-events-none fixed right-[6%] top-[10%] h-56 w-56 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand)_12%,transparent),transparent_68%)]",
  topBar:
    "absolute inset-x-0 top-0 z-10 h-[calc(3.5rem+env(safe-area-inset-top,0px))] pt-[env(safe-area-inset-top,0px)] lg:h-[calc(72px+env(safe-area-inset-top,0px))]",
  topBarContainer: "storefront-container flex h-full items-center",
  brandLink:
    "min-w-0 shrink truncate font-wordmark text-[1.25rem] font-semibold leading-none text-brand sm:text-[1.5rem] lg:text-[1.625rem] xl:text-[1.75rem]",
  layoutGrid:
    "relative grid min-h-[100dvh] w-full lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.95fr)] lg:gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(22rem,0.95fr)] xl:gap-10 2xl:gap-14",
  brandAside:
    "relative hidden min-w-0 overflow-y-auto max-sm:order-2 max-sm:flex max-sm:overflow-visible lg:sticky lg:top-0 lg:flex lg:h-[100dvh]",
  brandContent:
    "relative z-[1] flex min-h-[100dvh] w-full flex-col justify-between px-10 pb-10 pt-[calc(72px+env(safe-area-inset-top,0px))] max-sm:min-h-0 max-sm:px-4 max-sm:py-6 2xl:px-16 2xl:pb-12",
  brandBlock:
    "my-auto max-w-xl space-y-6 max-sm:space-y-4 2xl:max-w-2xl 2xl:space-y-7",
  brandTextStack: "space-y-4",
  brandEyebrow:
    "text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-brand",
  brandHeadline:
    "font-display text-[clamp(1.75rem,3.2vw,3.5rem)] leading-[1.08] tracking-tight text-ink",
  brandBody:
    "max-w-lg text-body-lg leading-relaxed text-ink-muted 2xl:text-[1.125rem]",
  brandFeatures: "max-w-md",
  brandFooter: "mt-8 text-body-sm text-ink-faint",
  mainCol:
    "relative flex min-h-[100dvh] max-sm:min-h-0 min-w-0 flex-col items-center justify-center px-4 py-8 pt-16 max-sm:pt-[calc(4rem+env(safe-area-inset-top,0px))] outline-none sm:px-6 md:px-8 lg:px-10 lg:py-12 lg:pt-[calc(72px+env(safe-area-inset-top,0px))] 2xl:px-14",
  ambientBlob:
    "pointer-events-none fixed inset-y-[8%] right-[6%] hidden w-[min(42%,18rem)] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand)_14%,transparent),transparent_70%)] blur-2xl lg:block",
  formWrapper:
    "relative w-full max-w-[min(100%,28rem)] xl:max-w-[min(100%,26rem)] 2xl:max-w-[min(100%,28rem)]",
  formAnimation: "relative motion-safe:animate-[auth-rise_420ms_ease-out_both]",
  formGlow:
    "pointer-events-none absolute -inset-3 hidden rounded-[1.25rem] bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--brand-subtle)_35%,transparent),transparent_72%)] opacity-80 sm:block sm:-inset-4",
} as const;
