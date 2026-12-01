"use client";
import { useCallback, useRef, useState } from "react";
import { useIsDesktopBreakpoint } from "../ui/useIsDesktopBreakpoint.hook";
import { useFilterHotkey } from "./useFilterHotkey.hook";
import type { CollapsibleTableFiltersProps } from "../../components/filters/CollapsibleTableFilters.component";
export function useCollapsibleTableFilters({
  defaultOpen = false,
  open,
  onOpenChange,
  enableHotkey = true,
}: CollapsibleTableFiltersProps) {
  const [openState, setOpenState] = useState(defaultOpen);
  const isOpen = open ?? openState;
  const setIsOpen = useCallback(
    (next: boolean) => {
      setOpenState(next);
      onOpenChange?.(next);
    },
    [onOpenChange],
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDesktop = useIsDesktopBreakpoint();

  useFilterHotkey(enableHotkey, containerRef, setIsOpen);

  const handleToggle = () => setIsOpen(!isOpen);
  const handleCloseSheet = () => setIsOpen(false);

  return { containerRef, isOpen, isDesktop, handleToggle, handleCloseSheet };
}
