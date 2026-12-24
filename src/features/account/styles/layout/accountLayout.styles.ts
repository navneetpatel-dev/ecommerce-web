import { cn } from "@/shared/utils/dom/cn";

export const accountLayoutStyles = {
  root: (isWorkspace: boolean) =>
    cn("relative", isWorkspace ? "min-w-0" : undefined),
  ambientGradient: "hidden",
  content: (isWorkspace: boolean) =>
    cn(
      "relative",
      isWorkspace ? "w-full min-w-0" : "storefront-container py-6 md:py-8",
    ),
  header: (isWorkspace: boolean) =>
    cn(isWorkspace ? "mb-6" : "mb-8 max-sm:mb-4"),
  title:
    "mt-1.5 font-display text-ink leading-[1.1] tracking-tight [font-size:var(--text-display-sm)]",
  hint: "mt-2 max-w-xl text-body text-ink-muted",
  mobileBack:
    "mb-5 max-sm:mb-2 inline-flex min-h-11 items-center gap-1 text-body-sm font-medium text-brand lg:hidden",
  workspaceNavContainer: "mb-6 flex flex-wrap gap-1 border-b border-line pb-3",
  workspaceNavList:
    "flex flex-wrap gap-1 max-sm:grid max-sm:w-full max-sm:grid-cols-4",
  workspaceActiveHeader: "mb-5",
  mobileNavButton: (selected: boolean) =>
    cn(
      "h-auto min-h-0 max-h-none gap-2 px-3.5 py-2 text-body-sm max-sm:min-h-14 max-sm:w-full max-sm:min-w-0 max-sm:flex-col max-sm:gap-1.5 max-sm:whitespace-normal max-sm:px-0.5 max-sm:text-center max-sm:text-caption max-sm:leading-tight",
      selected
        ? "border-brand/40 bg-brand-subtle font-semibold text-brand hover:bg-brand-subtle hover:text-brand"
        : "border-line text-ink-muted hover:border-ink/25 hover:text-ink",
    ),
  layoutGrid: (isWorkspace: boolean) =>
    isWorkspace
      ? "w-full min-w-0"
      : "grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10",
  desktopAside: "hidden lg:block",
  desktopNav:
    "sticky top-24 isolate border border-line bg-surface p-1.5 shadow-elevation-1 rounded-lg",
  desktopNavList: "space-y-0.5",
  desktopNavButton: (selected: boolean) =>
    cn(
      "h-auto min-h-0 max-h-none w-full items-start justify-start gap-3 whitespace-normal rounded-md px-3 py-2.5 text-left font-normal leading-normal",
      selected
        ? "bg-brand-subtle hover:bg-brand-subtle"
        : "hover:bg-brand-subtle/40",
    ),
  desktopNavIcon: (selected: boolean) =>
    cn("mt-0.5 shrink-0", selected ? "text-brand" : "text-ink-muted"),
  desktopNavLabel: (selected: boolean) =>
    cn(
      "block text-[0.875rem] font-medium",
      selected ? "text-ink" : "text-ink-muted",
    ),
  desktopNavDescription:
    "mt-0.5 block text-caption leading-snug text-ink-faint",
  mainColumn: "min-w-0",
  mobileActiveHeader: "mb-5 max-sm:mb-3 lg:hidden",
  mobileActiveDescription: "mt-1 text-[0.875rem] text-ink-muted",
} as const;
