"use client";

import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";

import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { ResponsiveFiltersPanel } from "@/shared/components/filters/ResponsiveFiltersPanel.component";
import { ResponsiveSearchBar } from "@/shared/components/filters/ResponsiveSearchBar.component";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { AdminSelectFilterField } from "../shared/AdminSelectFilterField.component";
import { AdminVendorFilterSelect } from "../vendors/AdminVendorFilterSelect.component";

export interface AdminFinanceFilterOption {
  value: string;
  label: string;
}

export interface AdminFinanceFiltersProps {
  idPrefix: string;
  search: string;
  searchPlaceholder: string;
  onSearchChange: (value: string) => void;
  vendorId?: string;
  onVendorChange?: (value: string) => void;
  from: string;
  to: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  status?: string;
  statusOptions?: readonly AdminFinanceFilterOption[];
  onStatusChange?: (value: string) => void;
  paymentMethod?: string;
  paymentMethodOptions?: readonly AdminFinanceFilterOption[];
  onPaymentMethodChange?: (value: string) => void;
  onReset: () => void;
}

export function AdminFinanceFilters({
  idPrefix,
  search,
  searchPlaceholder,
  onSearchChange,
  vendorId = "",
  onVendorChange,
  from,
  to,
  onFromChange,
  onToChange,
  status = "",
  statusOptions,
  onStatusChange,
  paymentMethod = "",
  paymentMethodOptions,
  onPaymentMethodChange,
  onReset,
}: AdminFinanceFiltersProps) {
  const activeFilterCount = [
    vendorId,
    from || to ? "dates" : "",
    status,
    paymentMethod,
  ].filter(Boolean).length;

  const responsive = useResponsiveTableFilters({
    onSearchChange,
    onClear: onReset,
  });

  return (
    <ResponsiveFiltersPanel
      activeFilterCount={activeFilterCount}
      desktopOpen={responsive.desktopOpen}
      mobileSheetOpen={responsive.mobileSheetOpen}
      onToggleDesktop={responsive.handleToggleDesktop}
      onCloseMobileSheet={responsive.handleCloseMobileSheet}
      onClear={onReset}
      searchBar={
        <ResponsiveSearchBar
          id={`${idPrefix}-search`}
          value={search}
          onChange={responsive.handleSearchInputChange}
          onClear={responsive.handleSearchClear}
          placeholder={searchPlaceholder}
          activeFilterCount={activeFilterCount}
          onOpenMobileFilters={responsive.handleOpenMobileSheet}
          showShortcutHint
        />
      }
    >
      <div className={filterFieldGridStyles.three}>
        <DateRangeFields
          from={from}
          to={to}
          onFromChange={onFromChange}
          onToChange={onToChange}
          fromId={`${idPrefix}-from`}
          toId={`${idPrefix}-to`}
          layout="inline"
        />
        {statusOptions && onStatusChange ? (
          <div>
            <AdminSelectFilterField
              id={`${idPrefix}-status`}
              label="Status"
              value={status}
              allLabel="All statuses"
              options={statusOptions}
              onChange={onStatusChange}
            />
          </div>
        ) : null}
        {paymentMethodOptions && onPaymentMethodChange ? (
          <div>
            <AdminSelectFilterField
              id={`${idPrefix}-payment-method`}
              label="Payment Method"
              value={paymentMethod}
              allLabel="All methods"
              options={paymentMethodOptions}
              onChange={onPaymentMethodChange}
            />
          </div>
        ) : null}
        {onVendorChange ? (
          <div>
            <AdminVendorFilterSelect
              value={vendorId}
              onChange={onVendorChange}
            />
          </div>
        ) : null}
      </div>
    </ResponsiveFiltersPanel>
  );
}
