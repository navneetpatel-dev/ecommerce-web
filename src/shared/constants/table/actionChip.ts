import { cn } from "@/shared/utils/dom/cn";
import type { TableActionTone } from "./tableActionTone";

const inlineToneClass: Record<TableActionTone, string> = {
  danger: cn(
    "border border-danger/35 bg-danger-subtle text-danger shadow-elevation-1",
    "hover:border-danger hover:bg-danger hover:text-paper",
    "focus-visible:outline-danger transition-all font-semibold rounded-lg",
  ),
  success: cn(
    "border border-success/35 bg-success-subtle text-success shadow-elevation-1",
    "hover:border-success hover:bg-success hover:text-paper",
    "focus-visible:outline-success transition-all font-semibold rounded-lg",
  ),
  neutral: cn(
    "border border-line-strong/80 bg-surface text-ink shadow-elevation-1",
    "hover:border-ink hover:bg-ink hover:text-paper",
    "transition-all font-medium rounded-lg",
  ),
  edit: cn(
    "border border-brand/35 bg-brand-subtle text-brand shadow-elevation-1",
    "hover:border-brand hover:bg-brand hover:text-on-brand",
    "transition-all font-medium rounded-lg",
  ),
  archive: cn(
    "border border-warning/35 bg-warning-subtle text-warning shadow-elevation-1",
    "hover:border-warning hover:bg-warning hover:text-paper",
    "transition-all font-medium rounded-lg",
  ),
};

/** The one look of a row action shown outside a ⋮ menu. */
export function actionChipClass(tone: TableActionTone = "neutral") {
  return cn(
    "h-8 min-h-8 max-h-8 w-auto gap-1.5 rounded-lg px-3 sm:px-3 text-caption sm:text-caption [&_svg]:!size-3.5",
    inlineToneClass[tone],
  );
}
