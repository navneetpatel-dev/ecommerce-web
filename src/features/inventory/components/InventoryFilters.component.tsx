"use client";

import type { ChangeEvent, ReactNode } from "react";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { LABELS } from "@/shared/constants/labels";
import { PRODUCT_STATUS } from "@/shared/constants/statuses";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { STOCK_LEVEL_FILTERS, STOCK_SORTS } from "../constants/stockViews";
import type { useStockList } from "../hooks/useStockList.hook";
import { inventoryStyles as styles } from "../styles/inventory.styles";
import { StockFilterSelect } from "./StockFilterSelect.component";

const STATUS_OPTIONS = Object.values(PRODUCT_STATUS).map((value) => ({
  value,
  label: formatStatusLabel(value),
}));

type InventoryFiltersProps = ReturnType<typeof useStockList>["filters"] & {
  children?: ReactNode;
};

export function InventoryFilters(filters: InventoryFiltersProps) {
  const responsive = useResponsiveTableFilters({
    onSearchChange: (value) =>
      filters.onSearchChange({
        target: { value },
      } as ChangeEvent<HTMLInputElement>),
    onClear: filters.onClear,
  });

  const handleSearchClear = () => {
    filters.onSearchChange({
      target: { value: "" },
    } as ChangeEvent<HTMLInputElement>);
  };

  const activeFilterCount =
    filters.activeCount - Number(Boolean(filters.search.trim()));

  const criticalHint =
    filters.criticalUnits === null ? null : (
      <p className={styles.filterHint}>
        {formatLabel(LABELS.stockCriticalHint, {
          count: filters.criticalUnits,
        })}
      </p>
    );

  const searchBar = (
    <ResponsiveSearchBar
      id="inventory-search"
      value={filters.search}
      placeholder={LABELS.stockSearchPlaceholder}
      onChange={filters.onSearchChange}
      onClear={handleSearchClear}
      onOpenMobileFilters={responsive.handleOpenMobileSheet}
      activeFilterCount={activeFilterCount}
      showShortcutHint
    />
  );

  return (
    <div className={styles.filterStack}>
      <ResponsiveFiltersPanel
        title="Filters"
        activeFilterCount={activeFilterCount}
        desktopOpen={responsive.desktopOpen}
        mobileSheetOpen={responsive.mobileSheetOpen}
        onToggleDesktop={responsive.handleToggleDesktop}
        onCloseMobileSheet={responsive.handleCloseMobileSheet}
        onClear={filters.onClear}
        searchBar={searchBar}
      >
        <div className={styles.filters}>
          {filters.children}
          <StockFilterSelect
            id="inventory-level"
            label={LABELS.stockLevelFilter}
            anyLabel={LABELS.stockLevelAll}
            options={STOCK_LEVEL_FILTERS}
            value={filters.level}
            onChange={filters.onLevelChange}
          />
          <StockFilterSelect
            id="inventory-status"
            label={LABELS.stockProductStatus}
            anyLabel={LABELS.stockAnyStatus}
            options={STATUS_OPTIONS}
            value={filters.status}
            onChange={filters.onStatusChange}
          />
          <StockFilterSelect
            id="inventory-sort"
            label={LABELS.stockSortBy}
            anyLabel={LABELS.stockSortLowest}
            options={STOCK_SORTS.slice(1)}
            value={filters.sort}
            onChange={filters.onSortChange}
          />
        </div>
        {criticalHint}
      </ResponsiveFiltersPanel>
    </div>
  );
}
