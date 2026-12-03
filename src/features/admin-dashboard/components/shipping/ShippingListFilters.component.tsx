import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { AdminVendorFilterSelect } from "../vendors/AdminVendorFilterSelect.component";
import { ShippingFilterFields } from "./ShippingFilterFields.component";
import { ShippingZonePicker } from "./ShippingZonePicker.component";
import {
  shippingTabFields,
  shippingSearchPlaceholders,
} from "../../constants/shipping/shippingFilterFields";
import type { ShippingTab } from "../../types/shipping/shippingListFilters.types";
import type { useShippingList } from "../../hooks/shipping/useShippingList.hook";

type ListFilters = Pick<
  ReturnType<typeof useShippingList>,
  "filters" | "responsive" | "activeCount" | "onFilterChange" | "onClear"
>;

export function ShippingSearch({
  tab,
  list,
}: {
  tab: ShippingTab;
  list: ListFilters;
}) {
  const { filters, responsive, activeCount } = list;
  return (
    <ResponsiveSearchBar
      id={`shipping-${tab}-search`}
      value={filters.search ?? ""}
      placeholder={shippingSearchPlaceholders[tab]}
      onChange={responsive.handleSearchInputChange}
      onClear={responsive.handleSearchClear}
      onOpenMobileFilters={responsive.handleOpenMobileSheet}
      activeFilterCount={activeCount}
      showShortcutHint
    />
  );
}

export function ShippingListFilters({
  tab,
  list,
}: {
  tab: ShippingTab;
  list: ListFilters;
}) {
  const { filters, activeCount, onClear, onFilterChange, responsive } = list;
  const onZoneChange = (value: string) => onFilterChange("zoneId", value);
  const onVendorChange = (value: string) => onFilterChange("vendorId", value);
  const fields = shippingTabFields[tab];
  const onFromChange = (value: string) => onFilterChange("from", value);
  const onToChange = (value: string) => onFilterChange("to", value);
  const dateLabel = tab === "rto" ? "Failed attempt (IST)" : "Requested date";
  return (
    <ResponsiveFiltersPanel
      activeFilterCount={activeCount}
      desktopOpen={responsive.desktopOpen}
      mobileSheetOpen={responsive.mobileSheetOpen}
      onToggleDesktop={responsive.handleToggleDesktop}
      onCloseMobileSheet={responsive.handleCloseMobileSheet}
      onClear={onClear}
    >
      <ShippingFilterFields
        prefix={`shipping-${tab}`}
        fields={fields}
        values={filters}
        onChange={onFilterChange}
        trailing={
          tab === "rto" || tab === "redelivery" ? (
            <DateRangeFields
              layout="inline"
              fromId={`shipping-${tab}-from`}
              toId={`shipping-${tab}-to`}
              fromLabel={`${dateLabel} from`}
              toLabel={`${dateLabel} to`}
              from={filters.from ?? ""}
              to={filters.to ?? ""}
              onFromChange={onFromChange}
              onToChange={onToChange}
            />
          ) : null
        }
      >
        {tab === "rates" ? (
          <ShippingZonePicker
            value={filters.zoneId ?? ""}
            onChange={onZoneChange}
            allowNone
          />
        ) : null}
        {tab !== "zones" ? (
          <AdminVendorFilterSelect
            value={filters.vendorId ?? ""}
            onChange={onVendorChange}
          />
        ) : null}
      </ShippingFilterFields>
    </ResponsiveFiltersPanel>
  );
}
