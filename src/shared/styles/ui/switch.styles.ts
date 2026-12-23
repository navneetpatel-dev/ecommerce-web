export const switchStyles = {
  root: "tap-target peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-brand data-[state=unchecked]:border-line-strong data-[state=unchecked]:bg-surface",
  thumb:
    "pointer-events-none block h-5 w-5 rounded-full bg-line-strong border border-line-strong shadow-elevation-1 ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0 data-[state=checked]:border-transparent data-[state=checked]:bg-on-brand",
} as const;
