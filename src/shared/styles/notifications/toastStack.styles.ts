import {
  DESKTOP_TOAST_BOTTOM_CLASS,
  MOBILE_TOAST_BOTTOM_CLASS,
} from "@/shared/constants/layout/mobileRails";

export const toastStackStyles = {
  viewport: `${MOBILE_TOAST_BOTTOM_CLASS} ${DESKTOP_TOAST_BOTTOM_CLASS} pointer-events-none max-md:flex-col max-md:py-0 pl-[max(1rem,env(safe-area-inset-left,0px))] pr-[max(1rem,env(safe-area-inset-right,0px))]`,
  item: "grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-x-2 gap-y-0 rounded-xl px-3 pt-1 pb-3 shadow-elevation-2 max-md:max-w-[22rem] max-md:self-center max-md:pb-2",
  status:
    "col-start-1 row-start-1 grid size-7 shrink-0 place-items-center rounded-full",
  variants: {
    success: "bg-success-subtle text-success",
    info: "bg-brand-subtle text-brand",
    error: "bg-danger-subtle text-danger",
  },
  icon: "size-4",
  title: "col-start-2 row-start-1 min-w-0 text-body-sm font-semibold",
  message:
    "col-start-2 col-end-5 row-start-2 pr-1 text-body-sm leading-snug text-ink-muted [overflow-wrap:anywhere]",
  action:
    "group/toast-action col-start-3 row-start-1 min-h-11 min-w-11 max-w-[min(9rem,33vw)] whitespace-normal p-0 text-center hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  actionLabel:
    "rounded-full border border-brand/25 bg-brand-subtle px-2.5 py-1 text-caption leading-tight [overflow-wrap:anywhere] group-hover/toast-action:border-brand/50",
  close: "static col-start-4 row-start-1 size-11",
} as const;
