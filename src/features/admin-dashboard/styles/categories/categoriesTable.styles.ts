import { cn } from "@/shared/utils/dom/cn";

export const categoriesTableStyles = {
  wrapper: "space-y-4",
  sortableHandle: cn(
    "h-auto min-h-0 max-h-none w-auto cursor-grab touch-none px-0 max-lg:size-11 max-lg:min-h-11",
    "text-ink-faint hover:bg-transparent hover:text-ink active:cursor-grabbing",
  ),
  mobileImageAndHandle: "flex items-center justify-between gap-3",
  gripIcon: "h-4 w-4",
  hint: "mb-2 text-body-sm text-ink-muted",
  error: "mb-2 text-body-sm text-danger",
  nameColumn: "font-medium",
  nameCell: "flex flex-col",
  pathHint: "text-body-sm font-normal text-ink-muted",
  gstCell: "tabular-nums",
  slugColumn: "text-ink-muted font-mono text-body-sm",
  dragColWidth: "w-10",
  imageColWidth: "w-14",
} as const;
