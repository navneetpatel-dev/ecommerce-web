"use client";

import type { ReactNode } from "react";
import {
  useResponsiveTableFilters,
  type UseResponsiveTableFiltersParams,
} from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { ResponsiveFiltersPanel } from "./ResponsiveFiltersPanel.component";
import { ResponsiveSearchBar } from "./ResponsiveSearchBar.component";

interface Props extends UseResponsiveTableFiltersParams {
  id: string;
  title?: string;
  search: string;
  placeholder: string;
  activeFilterCount: number;
  children: ReactNode;
}

export function SearchableFilters({
  id,
  title,
  search,
  placeholder,
  activeFilterCount,
  children,
  ...handlers
}: Props) {
  const responsive = useResponsiveTableFilters(handlers);
  return (
    <ResponsiveFiltersPanel
      title={title}
      activeFilterCount={activeFilterCount}
      desktopOpen={responsive.desktopOpen}
      mobileSheetOpen={responsive.mobileSheetOpen}
      onToggleDesktop={responsive.handleToggleDesktop}
      onCloseMobileSheet={responsive.handleCloseMobileSheet}
      onClear={handlers.onClear}
      searchBar={
        <ResponsiveSearchBar
          id={id}
          value={search}
          placeholder={placeholder}
          onChange={responsive.handleSearchInputChange}
          onClear={responsive.handleSearchClear}
          onOpenMobileFilters={responsive.handleOpenMobileSheet}
          activeFilterCount={activeFilterCount}
          showShortcutHint
        />
      }
    >
      {children}
    </ResponsiveFiltersPanel>
  );
}
