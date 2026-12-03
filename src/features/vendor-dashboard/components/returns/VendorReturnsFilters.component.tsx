"use client";

import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";
import { RETURN_STATUS } from "@/shared/constants/statuses";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { LABELS } from "@/shared/constants/labels";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";

export interface VendorReturnsFiltersProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onClear: () => void;
}

const ALL_STATUSES = "__ALL__";

export function VendorReturnsFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onClear,
}: VendorReturnsFiltersProps) {
  const responsive = useResponsiveTableFilters({
    onSearchChange,
    onClear,
  });

  const handleSelectChange = (value: string) => {
    onStatusChange(value === ALL_STATUSES ? "" : value);
  };

  const activeFilterCount = status ? 1 : 0;

  const searchBar = (
    <ResponsiveSearchBar
      id="vendor-returns-filter-search"
      value={search}
      placeholder="Search by return ID, product, reason..."
      onChange={responsive.handleSearchInputChange}
      onClear={responsive.handleSearchClear}
      onOpenMobileFilters={responsive.handleOpenMobileSheet}
      activeFilterCount={activeFilterCount}
      showShortcutHint
    />
  );

  return (
    <div className="space-y-3 sm:space-y-4">
      <ResponsiveFiltersPanel
        title="Filters"
        activeFilterCount={activeFilterCount}
        desktopOpen={responsive.desktopOpen}
        mobileSheetOpen={responsive.mobileSheetOpen}
        onToggleDesktop={responsive.handleToggleDesktop}
        onCloseMobileSheet={responsive.handleCloseMobileSheet}
        onClear={onClear}
        searchBar={searchBar}
      >
        <div className={filterFieldGridStyles.two}>
          <FormFieldFrame
            label={LABELS.returnStatus}
            htmlFor="vendor-returns-filter-status"
          >
            <Select
              value={status || ALL_STATUSES}
              onValueChange={handleSelectChange}
            >
              <SelectTrigger id="vendor-returns-filter-status">
                <SelectValue placeholder="All Return Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL_STATUSES}>
                  All Return Statuses
                </SelectItem>
                {Object.values(RETURN_STATUS).map((s) => (
                  <SelectItem key={s} value={s}>
                    {formatStatusLabel(s)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormFieldFrame>
        </div>
      </ResponsiveFiltersPanel>
    </div>
  );
}
