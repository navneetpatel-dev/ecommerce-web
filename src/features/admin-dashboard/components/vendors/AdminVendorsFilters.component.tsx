"use client";

import { ResponsiveFiltersPanel } from "@/shared/components/filters";
import {
  AdminVendorsFilterFields,
  type AdminVendorsFilterFieldsProps,
} from "./AdminVendorsFilterFields.component";

export interface AdminVendorsFiltersProps extends AdminVendorsFilterFieldsProps {
  activeFilterCount: number;
  onClearFilters: () => void;
  desktopOpen: boolean;
  mobileSheetOpen: boolean;
  onToggleDesktop: () => void;
  onCloseMobileSheet: () => void;
}

export function AdminVendorsFilters({
  activeFilterCount,
  onClearFilters,
  desktopOpen,
  mobileSheetOpen,
  onToggleDesktop,
  onCloseMobileSheet,
  ...fieldProps
}: AdminVendorsFiltersProps) {
  return (
    <ResponsiveFiltersPanel
      title="Filters"
      activeFilterCount={activeFilterCount}
      desktopOpen={desktopOpen}
      mobileSheetOpen={mobileSheetOpen}
      onToggleDesktop={onToggleDesktop}
      onCloseMobileSheet={onCloseMobileSheet}
      onClear={onClearFilters}
    >
      <AdminVendorsFilterFields {...fieldProps} />
    </ResponsiveFiltersPanel>
  );
}
