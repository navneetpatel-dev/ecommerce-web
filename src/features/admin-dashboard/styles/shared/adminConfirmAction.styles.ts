import { cn } from "@/shared/utils/dom/cn";
import { actionChipClass } from "@/shared/constants/table/actionChip";
import { tableMenuButtonClass } from "@/shared/constants/table/tableActionTone";
import type { AdminActionTone } from "../../utils/shared/adminActionTone";

export const adminConfirmActionStyles = {
  triggerButton: (
    resolvedTone: AdminActionTone,
    inline?: boolean,
    triggerClassName?: string,
  ) =>
    cn(
      "select-none cursor-pointer",
      inline
        ? actionChipClass(resolvedTone)
        : tableMenuButtonClass(resolvedTone),
      triggerClassName,
    ),
  reasonTextarea: "min-h-[6.5rem] resize-none",
  errorMessage: "text-body-sm text-danger",
} as const;
