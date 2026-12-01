"use client";

import { LABELS } from "@/shared/constants/labels";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { AdminSelectFilterField } from "../shared/AdminSelectFilterField.component";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export interface CategoriesFiltersProps {
  search: string;
  status: string;
  level: string;
  codEnabled: string;
  hasProducts: string;
  gstSource: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onLevelChange: (value: string) => void;
  onCodEnabledChange: (value: string) => void;
  onHasProductsChange: (value: string) => void;
  onGstSourceChange: (value: string) => void;
  onClear: () => void;
}

const STATUS_OPTIONS = [
  { value: "ACTIVE", label: "Active" },
  { value: "ARCHIVED", label: "Archived" },
] as const;

const LEVEL_OPTIONS = [
  { value: "root", label: "Root Categories" },
  { value: "child", label: "Subcategories" },
] as const;

const COD_OPTIONS = [
  { value: "true", label: "COD Enabled" },
  { value: "false", label: "COD Disabled" },
] as const;

const PRODUCTS_OPTIONS = [
  { value: "true", label: "Has Products" },
  { value: "false", label: "No Products" },
] as const;

const GST_SOURCE_OPTIONS = [
  { value: "own", label: "Own GST Rule" },
  { value: "inherited", label: "Inherited GST" },
  { value: "fallback", label: "Default (18%)" },
] as const;

export function CategoriesFilters({
  search,
  status,
  level,
  codEnabled,
  hasProducts,
  gstSource,
  onSearchChange,
  onStatusChange,
  onLevelChange,
  onCodEnabledChange,
  onHasProductsChange,
  onGstSourceChange,
  onClear,
}: CategoriesFiltersProps) {
  const responsive = useResponsiveTableFilters({
    onSearchChange,
    onClear,
  });

  const activeFilterCount = [
    status,
    level,
    codEnabled,
    hasProducts,
    gstSource,
  ].filter(Boolean).length;

  const searchBar = (
    <ResponsiveSearchBar
      id="categories-filter-search"
      value={search}
      placeholder="Search by category name or slug..."
      onChange={responsive.handleSearchInputChange}
      onClear={responsive.handleSearchClear}
      onOpenMobileFilters={responsive.handleOpenMobileSheet}
      activeFilterCount={activeFilterCount}
      showShortcutHint
    />
  );

  return (
    <div className={styles.pageStack}>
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
        <div className={styles.filterGridThree}>
          <AdminSelectFilterField
            id="categories-filter-status"
            label={LABELS.status}
            value={status}
            allLabel="All Statuses"
            options={STATUS_OPTIONS}
            onChange={onStatusChange}
          />
          <AdminSelectFilterField
            id="categories-filter-level"
            label="Hierarchy"
            value={level}
            allLabel="All Levels"
            options={LEVEL_OPTIONS}
            onChange={onLevelChange}
          />
          <AdminSelectFilterField
            id="categories-filter-cod"
            label="COD Support"
            value={codEnabled}
            allLabel="All"
            options={COD_OPTIONS}
            onChange={onCodEnabledChange}
          />
          <AdminSelectFilterField
            id="categories-filter-products"
            label="Products"
            value={hasProducts}
            allLabel="All"
            options={PRODUCTS_OPTIONS}
            onChange={onHasProductsChange}
          />
          <AdminSelectFilterField
            id="categories-filter-gst-source"
            label="GST Rule"
            value={gstSource}
            allLabel="All Rules"
            options={GST_SOURCE_OPTIONS}
            onChange={onGstSourceChange}
          />
        </div>
      </ResponsiveFiltersPanel>
    </div>
  );
}
