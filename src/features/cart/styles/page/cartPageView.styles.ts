import { PHONE_PAGE } from "@/shared/styles/layout/phonePage.styles";
export const cartPageViewStyles = {
  root: "relative",
  ambientGradient:
    "pointer-events-none absolute inset-x-0 top-0 h-[280px] bg-[radial-gradient(ellipse_at_20%_0%,_color-mix(in_srgb,var(--brand)_12%,transparent),transparent_55%)]",
  container: `storefront-container relative py-6 md:py-8 ${PHONE_PAGE.page}`,
  header: "flex items-end justify-between gap-4",
  headerDetails: "min-w-0",
  title: `mt-1.5 font-display text-ink leading-[1.1] tracking-tight [font-size:var(--text-display-sm)] ${PHONE_PAGE.title}`,
  mutationErrorMargin: "mt-4",
  layoutGrid:
    "mt-6 grid grid-cols-1 gap-8 max-sm:mt-4 lg:mt-8 lg:grid-cols-12 lg:gap-10",
  mainItemsColumn: "lg:col-span-7 xl:col-span-8",

  // OrderSummaryAside styles
  // Not sticky: with the offers listed it is taller than the screen, and a stuck panel
  // would keep its own total and Checkout button out of reach.
  aside: "lg:col-span-5 xl:col-span-4 lg:self-start",
  asideCard:
    "relative border border-line bg-surface-raised p-5 shadow-elevation-1",
  asideTitle: "mt-1 font-display text-[1.25rem] text-ink",
  asideDeliveryArea: "mt-4 space-y-1.5",
  asideWarningBanner:
    "mt-4 rounded-sm bg-warning-subtle px-3 py-2 text-body-sm text-warning-foreground",
  asideCheckoutButton: "mt-5 w-full",
  asideCheckoutLink: "inline-flex items-center justify-center gap-2",
  asideFooterNote: "mt-3 text-center text-[0.75rem] text-ink-muted",

  totalsList: "mt-5 space-y-2.5 text-[0.875rem]",
  totalsRow: "flex items-center justify-between gap-4",
  totalsLabel: "text-ink-muted",
  totalsValue: "tabular-nums text-ink",
} as const;
