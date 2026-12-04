export const reportExportMenuStyles = {
  trigger: "gap-1.5 px-2.5 sm:px-3.5 data-[state=open]:border-brand",
  triggerIcon: "text-brand",
  chevron: "text-ink-muted",
  menu: "z-50 w-[var(--radix-dropdown-menu-trigger-width)] rounded-md border border-line-strong bg-surface-raised p-1 shadow-elevation-2",
  item: "flex min-h-11 cursor-pointer items-center gap-2 rounded-sm px-2.5 text-body-sm text-ink outline-none data-[highlighted]:bg-brand-subtle data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  itemIcon: "size-4 shrink-0 text-brand",
} as const;
