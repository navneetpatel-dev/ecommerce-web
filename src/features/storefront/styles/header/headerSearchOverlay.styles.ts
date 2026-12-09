export const headerSearchOverlayStyles = {
  backdrop: "absolute inset-x-0 top-full h-dvh bg-overlay md:hidden",
  bar: "absolute inset-x-0 bottom-0 z-10 flex h-14 items-center pr-[calc(3rem+env(safe-area-inset-right,0px))] border-b border-line bg-surface md:hidden",
  field: "min-w-0 flex-1 pl-[env(safe-area-inset-left,0px)]",
} as const;
