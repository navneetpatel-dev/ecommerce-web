"use client";

import { useState } from "react";
import {
  useAdminCouponsPage,
  type CouponsTab,
} from "../../hooks/coupons/useAdminCouponsPage.hook";
import { CouponsPageHeader } from "../../components/coupons/CouponsPageHeader.component";
import { AdminVendorCouponSummary } from "../../components/coupons/AdminVendorCouponSummary.component";
import { CouponsTable } from "../../components/coupons/CouponsTable.component";
import { CouponsFilters } from "../../components/coupons/CouponsFilters.component";
import { CouponBatchesTab } from "../../components/coupons/CouponBatchesTab.component";
import { CouponBatchFilterChip } from "../../components/coupons/CouponDialogs/CouponBatchFilterChip.component";
import { AdminSectionTabs } from "../../components/shared/AdminSectionTabs.component";
import { ResponsiveSearchBar } from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { LABELS } from "@/shared/constants/labels";

export function AdminCouponsPage() {
  const page = useAdminCouponsPage();
  const [batchSearch, setBatchSearch] = useState("");
  const [batchExpiry, setBatchExpiry] = useState("");
  const [batchRedemptions, setBatchRedemptions] = useState("");
  const [batchFrom, setBatchFrom] = useState("");
  const [batchTo, setBatchTo] = useState("");

  const clearBatchFilters = () => {
    setBatchSearch("");
    setBatchExpiry("");
    setBatchRedemptions("");
    setBatchFrom("");
    setBatchTo("");
  };

  const couponResponsive = useResponsiveTableFilters({
    onSearchChange: page.filters.onSearchChange,
    onClear: page.filters.onClear,
  });

  const batchResponsive = useResponsiveTableFilters({
    onSearchChange: setBatchSearch,
    onClear: clearBatchFilters,
  });

  const handleTabChange = (value: string) => page.setTab(value as CouponsTab);

  const activeCouponFilterCount = [
    page.filters.status,
    page.filters.type,
    page.filters.vendorId,
    page.filters.discountBearer,
    page.filters.stackable,
    page.filters.showInOffers,
    page.filters.startFrom,
    page.filters.endTo,
  ].filter(Boolean).length;

  const couponSearchBar = (
    <ResponsiveSearchBar
      id="coupons-filter-search"
      value={page.filters.search}
      placeholder={LABELS.searchCouponCode}
      onChange={couponResponsive.handleSearchInputChange}
      onClear={couponResponsive.handleSearchClear}
      onOpenMobileFilters={couponResponsive.handleOpenMobileSheet}
      activeFilterCount={activeCouponFilterCount}
      showShortcutHint
    />
  );

  const activeBatchFilterCount = [
    batchExpiry,
    batchRedemptions,
    batchFrom || batchTo ? "dates" : "",
  ].filter(Boolean).length;

  const batchSearchBar = (
    <ResponsiveSearchBar
      id="coupon-batches-filter-search"
      value={batchSearch}
      placeholder="Search coupon batches by name..."
      onChange={batchResponsive.handleSearchInputChange}
      onClear={batchResponsive.handleSearchClear}
      onOpenMobileFilters={batchResponsive.handleOpenMobileSheet}
      activeFilterCount={activeBatchFilterCount}
      showShortcutHint
    />
  );

  const headerAction = (
    <CouponsPageHeader
      open={page.open}
      setOpen={page.setOpen}
      form={page.form}
      onSubmit={page.onSubmit}
      isPending={page.isPending}
      formLevelError={page.formLevelError}
      vendorMode={page.tab === "vendor"}
      ownerId={page.ownerId}
      onOwnerChange={page.changeOwner}
      hideTitle
    />
  );

  return (
    <AdminSectionTabs
      title={LABELS.coupons}
      defaultValue="platform"
      value={page.tab}
      onValueChange={handleTabChange}
      headerAction={headerAction}
      compactTabs
      tabsRight={page.tab === "batches" ? batchSearchBar : couponSearchBar}
      tabs={[
        {
          value: "platform",
          label: LABELS.platformCoupons,
          content: (
            <div className="space-y-4">
              <CouponsFilters
                {...page.filters}
                hideSearchBar
                externalResponsive={couponResponsive}
              />
              {page.batchFilter ? (
                <CouponBatchFilterChip
                  batchName={page.batchFilter.name}
                  onClear={page.clearBatchFilter}
                />
              ) : null}
              <CouponsTable
                coupons={page.coupons}
                loading={page.isLoading}
                pagination={page.pagination}
              />
            </div>
          ),
        },
        {
          value: "vendor",
          label: LABELS.vendorCoupons,
          content: (
            <div className="space-y-4">
              <CouponsFilters
                {...page.filters}
                hideSearchBar
                externalResponsive={couponResponsive}
              />
              <AdminVendorCouponSummary
                vendorId={page.filters.vendorId ?? ""}
              />
              <CouponsTable
                coupons={page.coupons}
                loading={page.isLoading}
                pagination={page.pagination}
                allowReject
              />
            </div>
          ),
        },
        {
          value: "batches",
          label: LABELS.couponBatches,
          content: (
            <CouponBatchesTab
              onShowBatch={page.showBatch}
              externalSearch={batchSearch}
              onExternalSearchChange={setBatchSearch}
              hideSearchBar
              externalResponsive={batchResponsive}
              expiryStatus={batchExpiry}
              onExpiryStatusChange={setBatchExpiry}
              redemptions={batchRedemptions}
              onRedemptionsChange={setBatchRedemptions}
              createdFrom={batchFrom}
              onCreatedFromChange={setBatchFrom}
              createdTo={batchTo}
              onCreatedToChange={setBatchTo}
              onClearFilters={clearBatchFilters}
            />
          ),
        },
      ]}
    />
  );
}
