"use client";

import { ResponsiveFiltersPanel } from "@/shared/components/filters";
import { AdminListControlFilters } from "../controls/AdminListControlFilters.component";
import {
  AdminVendorsFilterFields,
  type AdminVendorsFilterFieldsProps,
} from "./AdminVendorsFilterFields.component";

export interface AdminVendorsControlFilters {
  tag: string;
  restricted: string;
  onTagChange: (value: string) => void;
  onRestrictedChange: (value: string) => void;
}

export interface AdminVendorsFiltersProps extends AdminVendorsFilterFieldsProps {
  activeFilterCount: number;
  onClearFilters: () => void;
  controlFilters?: AdminVendorsControlFilters;
  desktopOpen: boolean;
  mobileSheetOpen: boolean;
  onToggleDesktop: () => void;
  onCloseMobileSheet: () => void;
}

export function AdminVendorsFilters({
  activeFilterCount,
  onClearFilters,
  controlFilters,
  desktopOpen,
  mobileSheetOpen,
  onToggleDesktop,
  onCloseMobileSheet,
  ...fieldProps
}: AdminVendorsFiltersProps) {
  const totalActiveCount =
    activeFilterCount +
    (controlFilters?.tag ? 1 : 0) +
    (controlFilters?.restricted ? 1 : 0);

  const handleClear = () => {
    onClearFilters();
    controlFilters?.onTagChange("");
    controlFilters?.onRestrictedChange("");
  };

  return (
    <ResponsiveFiltersPanel
      title="Filters"
      activeFilterCount={totalActiveCount}
      desktopOpen={desktopOpen}
      mobileSheetOpen={mobileSheetOpen}
      onToggleDesktop={onToggleDesktop}
      onCloseMobileSheet={onCloseMobileSheet}
      onClear={handleClear}
    >
      <AdminVendorsFilterFields {...fieldProps}>
        {controlFilters ? (
          <AdminListControlFilters
            kind="vendor"
            tag={controlFilters.tag}
            restricted={controlFilters.restricted}
            onTagChange={controlFilters.onTagChange}
            onRestrictedChange={controlFilters.onRestrictedChange}
          />
        ) : null}
      </AdminVendorsFilterFields>
    </ResponsiveFiltersPanel>
  );
}
