"use client";

import type { CashbackOffer } from "@/features/cashback";
import { DataTable } from "@/shared/components/DataTable";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { dateRangeToolbarStyles } from "@/shared/styles/forms/dateRangeToolbar.styles";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { LABELS } from "@/shared/constants/labels";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { CashbackOfferDialog } from "../../components/cashback-offers/CashbackOfferDialog.component";
import { CashbackOfferRowActions } from "../../components/cashback-offers/CashbackOfferRowActions.component";
import { AdminSelectFilterField } from "../../components/shared/AdminSelectFilterField.component";
import { useAdminCashbackOffersPage } from "../../hooks/cashback-offers/useAdminCashbackOffersPage.hook";
import { adminCashbackOffersStyles as styles } from "../../styles/cashback-offers/adminCashbackOffers.styles";
import { adminHeaderLayoutStyles as layoutStyles } from "../../styles/shared/adminHeaderLayout.styles";

const getRowId = (row: CashbackOffer) => row.id;

const STATUS_OPTIONS = [
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
] as const;

const STATE_OPTIONS = [
  { value: "LIVE", label: "Live" },
  { value: "SCHEDULED", label: "Scheduled" },
  { value: "ENDED", label: "Ended" },
  { value: "OFF", label: "Off" },
] as const;

const PAYMENT_OPTIONS = [
  { value: "RAZORPAY", label: "Razorpay" },
  { value: "COD", label: "Cash on Delivery" },
] as const;

export function AdminCashbackOffersPage() {
  return (
    <RequirePermission permission={PERMISSIONS.CASHBACK_MANAGE}>
      <AdminCashbackOffersContent />
    </RequirePermission>
  );
}

function AdminCashbackOffersContent() {
  const page = useAdminCashbackOffersPage();
  const responsive = useResponsiveTableFilters({
    onSearchChange: page.filters.onSearchChange,
    onClear: page.filters.onClear,
  });

  const renderActions = (row: CashbackOffer) => (
    <CashbackOfferRowActions offer={row} onDelete={page.handleDelete} />
  );

  return (
    <div className={styles.root}>
      <header className={styles.headerRow}>
        <div className={styles.headerInfo}>
          <h1 className={styles.heading}>{LABELS.adminCashbackOffers}</h1>
          <p className={styles.description}>
            {LABELS.adminCashbackOffersDescription}
          </p>
        </div>
        <CashbackOfferDialog />
      </header>

      <div className={layoutStyles.pageStack}>
        <ResponsiveFiltersPanel
          title="Filters"
          activeFilterCount={page.filters.activeCount}
          desktopOpen={responsive.desktopOpen}
          mobileSheetOpen={responsive.mobileSheetOpen}
          onToggleDesktop={responsive.handleToggleDesktop}
          onCloseMobileSheet={responsive.handleCloseMobileSheet}
          onClear={page.filters.onClear}
          searchBar={
            <ResponsiveSearchBar
              id="cashback-offers-filter-search"
              value={page.filters.search}
              placeholder="Search by offer title..."
              onChange={responsive.handleSearchInputChange}
              onClear={responsive.handleSearchClear}
              onOpenMobileFilters={responsive.handleOpenMobileSheet}
              activeFilterCount={page.filters.activeCount}
              showShortcutHint
            />
          }
        >
          <div className={layoutStyles.filterPanelStack}>
            <div className={layoutStyles.filterGridThree}>
              <AdminSelectFilterField
                id="cashback-offers-filter-status"
                label={LABELS.status}
                value={page.filters.status}
                allLabel="All Statuses"
                options={STATUS_OPTIONS}
                onChange={page.filters.onStatusChange}
              />
              <AdminSelectFilterField
                id="cashback-offers-filter-state"
                label="Offer State"
                value={page.filters.state}
                allLabel="All States"
                options={STATE_OPTIONS}
                onChange={page.filters.onStateChange}
              />
              <AdminSelectFilterField
                id="cashback-offers-filter-payment"
                label="Payment Method"
                value={page.filters.paymentMethod}
                allLabel="All Methods"
                options={PAYMENT_OPTIONS}
                onChange={page.filters.onPaymentMethodChange}
              />
            </div>

            <DateRangeFields
              from={page.filters.startsFrom}
              to={page.filters.endsTo}
              onFromChange={page.filters.onStartsFromChange}
              onToChange={page.filters.onEndsToChange}
              fromId="cashback-offers-filter-from"
              toId="cashback-offers-filter-to"
              className={dateRangeToolbarStyles.dateFields}
            />
          </div>
        </ResponsiveFiltersPanel>
      </div>

      <DataTable
        ariaLabel={LABELS.cashbackOffersTableAria}
        columns={page.columns}
        rows={page.rows}
        getRowId={getRowId}
        loading={page.loading}
        refreshing={page.refreshing}
        error={page.error}
        onRefresh={page.onRefresh}
        pagination={page.pagination}
        actions={renderActions}
        enableColumnVisibility
        enableDensityToggle
        enableExport
        enableSorting
        enableFullscreen
        fetchRowDetail={async (row) =>
          row as unknown as Record<string, unknown>
        }
      />
    </div>
  );
}
