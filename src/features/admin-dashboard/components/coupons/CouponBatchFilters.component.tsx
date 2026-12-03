"use client";

import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";

import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { AdminSelectFilterField } from "../shared/AdminSelectFilterField.component";

export interface CouponBatchFiltersProps {
  search: string;
  expiryStatus: string;
  redemptions: string;
  createdFrom: string;
  createdTo: string;
  hideSearchBar?: boolean;
  externalResponsive?: ReturnType<typeof useResponsiveTableFilters>;
  onSearchChange: (value: string) => void;
  onExpiryStatusChange: (value: string) => void;
  onRedemptionsChange: (value: string) => void;
  onCreatedFromChange: (value: string) => void;
  onCreatedToChange: (value: string) => void;
  onClear: () => void;
}

const EXPIRY_OPTIONS = [
  { value: "ACTIVE", label: "Active (Not Expired)" },
  { value: "EXPIRED", label: "Expired" },
] as const;

const REDEMPTION_OPTIONS = [
  { value: "HAS_REDEMPTIONS", label: "Has Redemptions" },
  { value: "NO_REDEMPTIONS", label: "No Redemptions" },
] as const;

export function CouponBatchFilters({
  search,
  expiryStatus,
  redemptions,
  createdFrom,
  createdTo,
  hideSearchBar = false,
  externalResponsive,
  onSearchChange,
  onExpiryStatusChange,
  onRedemptionsChange,
  onCreatedFromChange,
  onCreatedToChange,
  onClear,
}: CouponBatchFiltersProps) {
  const internalResponsive = useResponsiveTableFilters({
    onSearchChange,
    onClear,
  });
  const responsive = externalResponsive ?? internalResponsive;

  const activeFilterCount = [
    expiryStatus,
    redemptions,
    createdFrom || createdTo ? "dates" : "",
  ].filter(Boolean).length;

  return (
    <ResponsiveFiltersPanel
      activeFilterCount={activeFilterCount}
      desktopOpen={responsive.desktopOpen}
      mobileSheetOpen={responsive.mobileSheetOpen}
      onToggleDesktop={responsive.handleToggleDesktop}
      onCloseMobileSheet={responsive.handleCloseMobileSheet}
      onClear={onClear}
      searchBar={
        !hideSearchBar ? (
          <ResponsiveSearchBar
            id="coupon-batches-filter-search"
            value={search}
            placeholder="Search coupon batches by name..."
            onChange={responsive.handleSearchInputChange}
            onClear={responsive.handleSearchClear}
            onOpenMobileFilters={responsive.handleOpenMobileSheet}
            activeFilterCount={activeFilterCount}
            showShortcutHint
          />
        ) : undefined
      }
    >
      <div className={filterFieldGridStyles.three}>
        <DateRangeFields
          from={createdFrom}
          to={createdTo}
          onFromChange={onCreatedFromChange}
          onToChange={onCreatedToChange}
          fromId="coupon-batches-filter-from"
          toId="coupon-batches-filter-to"
          layout="inline"
        />
        <div>
          <AdminSelectFilterField
            id="coupon-batches-filter-expiry"
            label="Expiry Status"
            value={expiryStatus}
            allLabel="All batches"
            options={EXPIRY_OPTIONS}
            onChange={onExpiryStatusChange}
          />
        </div>
        <div>
          <AdminSelectFilterField
            id="coupon-batches-filter-redemptions"
            label="Redemptions"
            value={redemptions}
            allLabel="All"
            options={REDEMPTION_OPTIONS}
            onChange={onRedemptionsChange}
          />
        </div>
      </div>
    </ResponsiveFiltersPanel>
  );
}
