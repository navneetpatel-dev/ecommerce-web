"use client";

import { ResponsiveSearchBar } from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";

export interface AdminShippingZonesFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  onClear: () => void;
}

export function AdminShippingZonesFilters({
  search,
  onSearchChange,
  onClear,
}: AdminShippingZonesFiltersProps) {
  const responsive = useResponsiveTableFilters({
    onSearchChange,
    onClear,
  });

  return (
    <ResponsiveSearchBar
      id="admin-shipping-zones-filter-search"
      value={search}
      placeholder="Search zones by name, state, or pincode prefix..."
      onChange={responsive.handleSearchInputChange}
      onClear={responsive.handleSearchClear}
      onOpenMobileFilters={responsive.handleOpenMobileSheet}
      showFilterButton={false}
      showShortcutHint
    />
  );
}
