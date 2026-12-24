export const tooltipStyles = {
  content:
    "z-[1000] overflow-hidden rounded-sm bg-ink px-2.5 py-1 text-body-sm text-paper shadow-elevation-3 origin-(--radix-tooltip-content-transform-origin) animate-scale-in data-[state=closed]:animate-scale-out select-none pointer-events-none [overflow-wrap:anywhere] [max-inline-size:min(var(--radix-tooltip-content-available-width,100vw),var(--tooltip-max-width,20rem))]",
} as const;
