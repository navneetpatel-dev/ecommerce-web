"use client";

import { useCallback, useState, type ChangeEvent } from "react";

export interface UseResponsiveTableFiltersParams {
  onSearchChange: (value: string) => void;
  onClear: () => void;
  defaultDesktopOpen?: boolean;
}

export function useResponsiveTableFilters({
  onSearchChange,
  onClear,
  defaultDesktopOpen = false,
}: UseResponsiveTableFiltersParams) {
  const [desktopOpen, setDesktopOpen] = useState(defaultDesktopOpen);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const handleSearchInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onSearchChange(event.target.value);
    },
    [onSearchChange],
  );

  const handleSearchClear = useCallback(() => {
    onSearchChange("");
  }, [onSearchChange]);

  const handleToggleDesktop = useCallback(() => {
    setDesktopOpen((prev) => !prev);
  }, []);

  const handleOpenMobileSheet = useCallback(() => {
    setMobileSheetOpen(true);
  }, []);

  const handleCloseMobileSheet = useCallback(() => {
    setMobileSheetOpen(false);
  }, []);

  const handleClearMobileFilters = useCallback(() => {
    onClear();
  }, [onClear]);

  return {
    desktopOpen,
    mobileSheetOpen,
    handleSearchInputChange,
    handleSearchClear,
    handleToggleDesktop,
    handleOpenMobileSheet,
    handleCloseMobileSheet,
    handleClearMobileFilters,
  };
}
