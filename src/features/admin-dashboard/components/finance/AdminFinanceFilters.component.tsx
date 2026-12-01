"use client";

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
  vendorId: string;
  onVendorChange: (value: string) => void;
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
  vendorId,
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
      <div className="flex flex-wrap items-end gap-3">
        {statusOptions && onStatusChange ? (
          <div className="w-full sm:flex-1 sm:min-w-[10.5rem]">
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
          <div className="w-full sm:flex-1 sm:min-w-[10.5rem]">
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
        <div className="w-full sm:flex-1 sm:min-w-[12rem]">
          <AdminVendorFilterSelect value={vendorId} onChange={onVendorChange} />
        </div>
        <DateRangeFields
          from={from}
          to={to}
          onFromChange={onFromChange}
          onToChange={onToChange}
          fromId={`${idPrefix}-from`}
          toId={`${idPrefix}-to`}
          className="grid w-full grid-cols-2 gap-3 sm:flex sm:flex-[1.6] sm:min-w-[20rem] sm:flex-nowrap sm:items-end"
          fromClassName="sm:flex-1"
          toClassName="sm:flex-1"
        />
      </div>
    </ResponsiveFiltersPanel>
  );
}
