export const dateRangeToolbarStyles = {
  toolbar: "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
  dateFields: "w-full md:w-auto md:grid-cols-[repeat(2,minmax(10rem,1fr))]",
  compactActionGroup:
    "max-sm:grid max-sm:grid-cols-2 max-sm:[&>span]:min-w-0 max-sm:[&_button]:px-2",
  actions: "min-w-0 space-y-2 md:shrink-0",
} as const;
