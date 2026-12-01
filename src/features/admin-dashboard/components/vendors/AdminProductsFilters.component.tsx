"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";
import { PRODUCT_STATUS } from "@/shared/constants/statuses";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { LABELS } from "@/shared/constants/labels";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { CategoryTreeSelectItems, useCategories } from "@/features/categories";
import { AdminProductsPriceSortRow } from "./AdminProductsPriceSortRow.component";
import { AdminVendorFilterSelect } from "./AdminVendorFilterSelect.component";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export interface AdminProductsFiltersProps {
  search: string;
  status: string;
  categoryId?: string;
  vendorId?: string;
  inStock?: string;
  minPrice?: string;
  maxPrice?: string;
  sort?: string;
  hideStatus?: boolean;
  statusDisabled?: boolean;
  hideSearchBar?: boolean;
  externalResponsive?: ReturnType<typeof useResponsiveTableFilters>;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onCategoryChange?: (value: string) => void;
  onVendorChange?: (value: string) => void;
  onInStockChange?: (value: string) => void;
  onMinPriceChange?: (value: string) => void;
  onMaxPriceChange?: (value: string) => void;
  onSortChange?: (value: string) => void;
  onClear: () => void;
}

const ALL_OPTION = "__ALL__";
const STATUS_OPTIONS: readonly string[] = Object.values(PRODUCT_STATUS);

export function AdminProductsFilters(props: AdminProductsFiltersProps) {
  const { search, status, categoryId = "", vendorId = "" } = props;
  const {
    hideStatus = false,
    statusDisabled = false,
    hideSearchBar = false,
    externalResponsive,
    onClear,
  } = props;
  const { onSearchChange, onStatusChange, onCategoryChange, onVendorChange } =
    props;

  const { data: categories } = useCategories();
  const internalResponsive = useResponsiveTableFilters({
    onSearchChange,
    onClear,
  });
  const responsive = externalResponsive ?? internalResponsive;

  const activeFilterCount = [
    !hideStatus && !statusDisabled && status,
    categoryId,
    vendorId,
    props.inStock,
    props.minPrice,
    props.maxPrice,
    props.sort,
  ].filter(Boolean).length;

  const handleSelect = (setter?: (val: string) => void) => (val: string) => {
    setter?.(val === ALL_OPTION ? "" : val);
  };

  return (
    <div className={styles.pageStack}>
      {!hideSearchBar ? (
        <ResponsiveSearchBar
          id="admin-products-search"
          value={search}
          placeholder="Search name, SKU, tag..."
          onChange={responsive.handleSearchInputChange}
          onClear={responsive.handleSearchClear}
          onOpenMobileFilters={responsive.handleOpenMobileSheet}
          activeFilterCount={activeFilterCount}
          showShortcutHint
        />
      ) : null}

      <ResponsiveFiltersPanel
        title="Filters"
        activeFilterCount={activeFilterCount}
        desktopOpen={responsive.desktopOpen}
        mobileSheetOpen={responsive.mobileSheetOpen}
        onToggleDesktop={responsive.handleToggleDesktop}
        onCloseMobileSheet={responsive.handleCloseMobileSheet}
        onClear={onClear}
      >
        <div className={styles.filterPanelStack}>
          <div className={styles.filterGridThree}>
            {!hideStatus && (
              <FormFieldFrame
                label={LABELS.status}
                htmlFor="admin-products-status"
              >
                <Select
                  disabled={statusDisabled}
                  value={status || ALL_OPTION}
                  onValueChange={handleSelect(onStatusChange)}
                >
                  <SelectTrigger
                    id="admin-products-status"
                    className={
                      statusDisabled
                        ? styles.filterSelectDisabled
                        : styles.filterSelectTrigger
                    }
                  >
                    <SelectValue placeholder="All Statuses">
                      {status ? formatStatusLabel(status) : "All Statuses"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ALL_OPTION}>All Statuses</SelectItem>
                    {status && !STATUS_OPTIONS.includes(status) && (
                      <SelectItem value={status}>
                        {formatStatusLabel(status)}
                      </SelectItem>
                    )}
                    {STATUS_OPTIONS.map((s) => (
                      <SelectItem key={s} value={s}>
                        {formatStatusLabel(s)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormFieldFrame>
            )}

            <FormFieldFrame
              label={LABELS.category}
              htmlFor="admin-products-category"
            >
              <Select
                value={categoryId || ALL_OPTION}
                onValueChange={handleSelect(onCategoryChange)}
              >
                <SelectTrigger
                  id="admin-products-category"
                  className={styles.filterSelectTrigger}
                >
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_OPTION}>All Categories</SelectItem>
                  <CategoryTreeSelectItems categories={categories} />
                </SelectContent>
              </Select>
            </FormFieldFrame>

            <AdminVendorFilterSelect
              value={vendorId}
              onChange={onVendorChange}
            />
          </div>

          <AdminProductsPriceSortRow {...props} />
        </div>
      </ResponsiveFiltersPanel>
    </div>
  );
}
