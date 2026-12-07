import type { ReactNode } from "react";

export interface CollapsibleTableFiltersProps {
  /** Optional title for the toggle button, defaults to "Filters". */
  title?: string;
  /** Number of currently active filters, displayed as a badge. */
  activeCount?: number;
  /** Callback to clear/reset all filters. */
  onClear?: () => void;
  /** The filter controls to be rendered when expanded. */
  children: ReactNode;
  /** Initial open state, defaults to false for maximum table visibility. */
  defaultOpen?: boolean;
  /** Optional custom class name for the wrapper. */
  className?: string;
  /** Controlled open state. When set, the parent decides when the panel opens. */
  open?: boolean;
  /** Called when the user toggles the panel (or the hotkey opens it). */
  onOpenChange?: (open: boolean) => void;
  /** Optional right-aligned summary or secondary action. */
  summary?: ReactNode;
  /** Enables pressing '/' to expand and focus the search filter (defaults to true). */
  enableHotkey?: boolean;
  /** Optional result count indicator, e.g. { count: 8, total: 30 }. */
  resultCount?: { count: number; total?: number };
}
