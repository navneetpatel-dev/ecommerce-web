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
import { ORDER_STATUS } from "@/shared/constants/statuses";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { LABELS } from "@/shared/constants/labels";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";

export interface VendorOrdersFiltersProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onClear: () => void;
}

const ALL_STATUSES = "__ALL__";

export function VendorOrdersFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onClear,
}: VendorOrdersFiltersProps) {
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
      id="vendor-orders-filter-search"
      value={search}
      placeholder="Search by order ID, item name, SKU, tracking..."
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
            label={LABELS.orderStatus}
            htmlFor="vendor-orders-filter-status"
          >
            <Select
              value={status || ALL_STATUSES}
              onValueChange={handleSelectChange}
            >
              <SelectTrigger id="vendor-orders-filter-status">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL_STATUSES}>All Statuses</SelectItem>
                {Object.values(ORDER_STATUS).map((s) => (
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
