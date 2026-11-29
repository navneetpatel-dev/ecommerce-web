"use client";

import { CollapsibleTableFilters } from "@/shared/components/filters";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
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

type InventoryFiltersProps = ReturnType<typeof useStockList>["filters"];

export function InventoryFilters(filters: InventoryFiltersProps) {
  const criticalHint =
    filters.criticalUnits === null ? null : (
      <p className={styles.filterHint}>
        {formatLabel(LABELS.stockCriticalHint, {
          count: filters.criticalUnits,
        })}
      </p>
    );

  return (
    <CollapsibleTableFilters
      activeCount={filters.activeCount}
      onClear={filters.onClear}
    >
      <div className={styles.filters}>
        <FormFieldFrame label={LABELS.search} htmlFor="inventory-search">
          <Input
            id="inventory-search"
            value={filters.search}
            onChange={filters.onSearchChange}
            placeholder={LABELS.stockSearchPlaceholder}
          />
        </FormFieldFrame>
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
    </CollapsibleTableFilters>
  );
}
