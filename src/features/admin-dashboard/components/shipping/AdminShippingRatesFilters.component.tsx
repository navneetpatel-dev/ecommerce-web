"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { shippingRatesLabels } from "@/shared/constants/labels/shippingRates";
import { SHIPPING_METHOD } from "@/shared/constants/statuses";
import type { ShippingZoneOption } from "../../hooks/shipping/useAdminShippingRatesPage";
import { AdminVendorFilterSelect } from "../vendors/AdminVendorFilterSelect.component";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export interface AdminShippingRatesFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  zoneId: string;
  onZoneIdChange: (value: string) => void;
  method: string;
  onMethodChange: (value: string) => void;
  vendorId: string;
  onVendorIdChange: (value: string) => void;
  zones: ShippingZoneOption[];
  vendors?: Array<{ id: string; name: string }>;
  hideSearchBar?: boolean;
  externalResponsive?: ReturnType<typeof useResponsiveTableFilters>;
  onClear: () => void;
}

export function AdminShippingRatesFilters({
  search,
  onSearchChange,
  zoneId,
  onZoneIdChange,
  method,
  onMethodChange,
  vendorId,
  onVendorIdChange,
  zones,
  hideSearchBar = false,
  externalResponsive,
  onClear,
}: AdminShippingRatesFiltersProps) {
  const internalResponsive = useResponsiveTableFilters({
    onSearchChange,
    onClear,
  });
  const responsive = externalResponsive ?? internalResponsive;

  const handleVendorChange = (value: string) => {
    onVendorIdChange(value || "ALL");
  };

  const activeFilterCount =
    (zoneId !== "ALL" ? 1 : 0) +
    (method !== "ALL" ? 1 : 0) +
    (vendorId !== "ALL" ? 1 : 0);

  return (
    <div className={styles.pageStack}>
      {!hideSearchBar ? (
        <ResponsiveSearchBar
          id="admin-shipping-rates-filter-search"
          value={search}
          placeholder="Search rates by zone, vendor, or method..."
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
        <div className={styles.filterGridThree}>
          <FormFieldFrame
            label={shippingRatesLabels.zone}
            htmlFor="admin-shipping-rates-filter-zone"
          >
            <Select value={zoneId} onValueChange={onZoneIdChange}>
              <SelectTrigger
                id="admin-shipping-rates-filter-zone"
                className={styles.filterSelectTrigger}
              >
                <SelectValue placeholder="All Zones" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Zones</SelectItem>
                {zones.map((z) => (
                  <SelectItem key={z.id} value={z.id}>
                    {z.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormFieldFrame>

          <FormFieldFrame
            label={shippingRatesLabels.method}
            htmlFor="admin-shipping-rates-filter-method"
          >
            <Select value={method} onValueChange={onMethodChange}>
              <SelectTrigger
                id="admin-shipping-rates-filter-method"
                className={styles.filterSelectTrigger}
              >
                <SelectValue placeholder="All Methods" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Methods</SelectItem>
                <SelectItem value={SHIPPING_METHOD.STANDARD}>
                  Standard
                </SelectItem>
                <SelectItem value={SHIPPING_METHOD.EXPRESS}>Express</SelectItem>
              </SelectContent>
            </Select>
          </FormFieldFrame>

          <AdminVendorFilterSelect
            value={vendorId === "ALL" ? "" : vendorId}
            onChange={handleVendorChange}
          />
        </div>
      </ResponsiveFiltersPanel>
    </div>
  );
}
