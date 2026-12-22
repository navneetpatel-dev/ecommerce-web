"use client";

import { LABELS } from "@/shared/constants/labels";
import { COUPON_STATUS_VALUES } from "@/shared/constants/statuses";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { COUPON_TYPES } from "../../constants/coupons/constants";
import { AdminVendorFilterSelect } from "../vendors/AdminVendorFilterSelect.component";
import { AdminSelectFilterField } from "../shared/AdminSelectFilterField.component";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export interface CouponsFiltersProps {
  search: string;
  status: string;
  type: string;
  vendorId?: string;
  discountBearer?: string;
  stackable?: string;
  showInOffers?: string;
  startFrom?: string;
  endTo?: string;
  hideSearchBar?: boolean;
  externalResponsive?: ReturnType<typeof useResponsiveTableFilters>;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onVendorChange?: (value: string) => void;
  onDiscountBearerChange?: (value: string) => void;
  onStackableChange?: (value: string) => void;
  onShowInOffersChange?: (value: string) => void;
  onStartFromChange?: (value: string) => void;
  onEndToChange?: (value: string) => void;
  onClear: () => void;
}

const STATUS_OPTIONS = COUPON_STATUS_VALUES.map((value) => ({
  value,
  label: formatStatusLabel(value),
}));

const BEARER_OPTIONS = [
  { value: "PLATFORM", label: "Platform" },
  { value: "VENDOR", label: "Vendor" },
] as const;

const STACKABLE_OPTIONS = [
  { value: "true", label: "Stackable" },
  { value: "false", label: "Non-stackable" },
] as const;

const OFFERS_OPTIONS = [
  { value: "true", label: "Listed in Offers" },
  { value: "false", label: "Hidden Code" },
] as const;

function countCouponFilters({
  status,
  type,
  vendorId,
  discountBearer,
  stackable,
  showInOffers,
  startFrom,
  endTo,
}: CouponsFiltersProps) {
  return [
    status,
    type,
    vendorId,
    discountBearer,
    stackable,
    showInOffers,
    startFrom,
    endTo,
  ].filter(Boolean).length;
}
export function CouponSearchBar({
  filters,
  responsive,
}: {
  filters: CouponsFiltersProps;
  responsive: ReturnType<typeof useResponsiveTableFilters>;
}) {
  return (
    <ResponsiveSearchBar
      id="coupons-filter-search"
      value={filters.search}
      placeholder={LABELS.searchCouponCode}
      onChange={responsive.handleSearchInputChange}
      onClear={responsive.handleSearchClear}
      onOpenMobileFilters={responsive.handleOpenMobileSheet}
      activeFilterCount={countCouponFilters(filters)}
      showShortcutHint
    />
  );
}
export function CouponsFilters(props: CouponsFiltersProps) {
  const {
    status,
    type,
    vendorId = "",
    discountBearer = "",
    stackable = "",
    showInOffers = "",
    startFrom = "",
    endTo = "",
    hideSearchBar = false,
    externalResponsive,
    onSearchChange,
    onStatusChange,
    onTypeChange,
    onVendorChange,
    onDiscountBearerChange,
    onStackableChange,
    onShowInOffersChange,
    onStartFromChange,
    onEndToChange,
    onClear,
  } = props;
  const internalResponsive = useResponsiveTableFilters({
    onSearchChange,
    onClear,
  });
  const responsive = externalResponsive ?? internalResponsive;

  const activeFilterCount = countCouponFilters(props);
  return (
    <div className={styles.pageStack}>
      {!hideSearchBar ? (
        <CouponSearchBar filters={props} responsive={responsive} />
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
            <AdminSelectFilterField
              id="coupons-filter-status"
              label={LABELS.status}
              value={status}
              allLabel={LABELS.allStatuses}
              options={STATUS_OPTIONS}
              onChange={onStatusChange}
            />
            <AdminSelectFilterField
              id="coupons-filter-type"
              label={LABELS.couponType}
              value={type}
              allLabel={LABELS.allTypes}
              options={COUPON_TYPES}
              onChange={onTypeChange}
            />
            {onDiscountBearerChange ? (
              <AdminSelectFilterField
                id="coupons-filter-bearer"
                label="Discount Bearer"
                value={discountBearer}
                allLabel="All Bearers"
                options={BEARER_OPTIONS}
                onChange={onDiscountBearerChange}
              />
            ) : null}
            {onStackableChange ? (
              <AdminSelectFilterField
                id="coupons-filter-stackable"
                label="Stackable"
                value={stackable}
                allLabel="All"
                options={STACKABLE_OPTIONS}
                onChange={onStackableChange}
              />
            ) : null}
            {onShowInOffersChange ? (
              <AdminSelectFilterField
                id="coupons-filter-offers"
                label="Offers Visibility"
                value={showInOffers}
                allLabel="All"
                options={OFFERS_OPTIONS}
                onChange={onShowInOffersChange}
              />
            ) : null}
            {onVendorChange ? (
              <AdminVendorFilterSelect
                value={vendorId}
                onChange={onVendorChange}
              />
            ) : null}
            {onStartFromChange && onEndToChange ? (
              <DateRangeFields
                from={startFrom}
                to={endTo}
                onFromChange={onStartFromChange}
                onToChange={onEndToChange}
                fromId="coupons-filter-start-from"
                toId="coupons-filter-end-to"
                layout="inline"
              />
            ) : null}
          </div>
        </div>
      </ResponsiveFiltersPanel>
    </div>
  );
}
