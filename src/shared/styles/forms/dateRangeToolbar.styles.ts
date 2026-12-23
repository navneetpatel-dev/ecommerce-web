export const dateRangeToolbarStyles = {
  toolbar: "flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between",
  dateFields: "w-full lg:w-auto lg:grid-cols-[repeat(2,minmax(10rem,1fr))]",
  compactActionGroup:
    "max-sm:grid max-sm:grid-cols-2 max-sm:[&>span]:min-w-0 max-sm:[&_button]:px-2",
  actions: "min-w-0 space-y-2 lg:shrink-0",
} as const;
