import { HOVER_ON_SURFACE } from "@/shared/styles/interaction.styles";

export const inAppNotificationsBellStyles = {
  container: "md:relative",
  panel:
    "absolute right-0 z-50 overflow-hidden border-b border-line bg-surface max-md:inset-x-0 max-md:top-full max-md:pl-[env(safe-area-inset-left,0px)] max-md:pr-[env(safe-area-inset-right,0px)] max-md:shadow-elevation-2 max-md:motion-safe:transition-[opacity,translate,visibility] max-md:duration-[var(--motion-base)] max-md:ease-out md:mt-2 md:w-96 md:rounded-xl md:border md:shadow-elevation-3",
  panelClosed:
    "pointer-events-none invisible opacity-0 max-md:-translate-y-1.5 md:hidden",
  panelHeader:
    "flex items-center justify-between gap-2 border-b border-line px-4 py-2.5 max-sm:flex-wrap",
  markAll:
    "inline-flex items-center gap-1 text-caption font-medium text-brand hover:underline cursor-pointer max-sm:min-h-11",
  list: "max-h-80 overflow-y-auto divide-y divide-line/50 max-sm:overscroll-contain max-sm:max-h-[min(20rem,calc(var(--visible-viewport-height,100dvh)-9rem))]",
  itemTitle:
    "text-caption font-semibold text-ink max-sm:min-w-0 max-sm:[overflow-wrap:anywhere]",
  markRead:
    "mt-0.5 size-2.5 shrink-0 cursor-pointer rounded-full bg-brand max-sm:mt-0 max-sm:grid max-sm:size-11 max-sm:place-items-center max-sm:bg-transparent max-sm:before:size-2.5 max-sm:before:rounded-full max-sm:before:bg-brand max-sm:before:content-['']",
  message:
    "whitespace-pre-line text-caption text-ink-muted max-sm:[overflow-wrap:anywhere] sm:line-clamp-3",
  itemFooter:
    "flex items-center justify-between pt-1 max-sm:flex-wrap max-sm:gap-x-2",
  date: "text-caption text-ink-muted max-sm:text-caption",
  link: "text-caption font-medium text-brand hover:underline max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:[overflow-wrap:anywhere]",
  trigger: `relative inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink transition-colors ${HOVER_ON_SURFACE}`,
} as const;
