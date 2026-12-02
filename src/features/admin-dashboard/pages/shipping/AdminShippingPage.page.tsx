"use client";

import { Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { shippingRatesLabels } from "@/shared/constants/labels/shippingRates";
import { ResponsiveSearchBar } from "@/shared/components/filters";
import { useUrlTabState } from "@/shared/hooks/navigation/useUrlTabState.hook";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { AdminDataPage } from "../shared/AdminDataPage.page";
import { AdminSectionTabs } from "../../components/shared/AdminSectionTabs.component";
import { AdminShippingZoneDialog } from "../../components/shipping/AdminShippingZoneDialog.component";
import { AdminShippingRateDialog } from "../../components/shipping/AdminShippingRateDialog.component";
import { AdminShippingRatesFilters } from "../../components/shipping/AdminShippingRatesFilters.component";
import { RtoQueuePanel } from "../../components/shipping/RtoQueuePanel.component";
import { RedeliveryQueuePanel } from "../../components/shipping/RedeliveryQueuePanel.component";
import { useAdminShippingPage } from "../../hooks/shipping/useAdminShippingPage";
import { useAdminShippingRatesPage } from "../../hooks/shipping/useAdminShippingRatesPage";
import { adminPagesStyles } from "../shared/adminPages.styles";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export function AdminShippingPage() {
  const page = useAdminShippingPage();
  const ratesPage = useAdminShippingRatesPage();
  const [activeTab, setActiveTab] = useUrlTabState(
    ["zones", "rates", "redelivery", "rto"],
    "zones",
  );

  const zonesResponsive = useResponsiveTableFilters({
    onSearchChange: page.setSearch,
    onClear: page.onClearFilters,
  });
  const ratesResponsive = useResponsiveTableFilters({
    onSearchChange: ratesPage.setSearch,
    onClear: ratesPage.onClearFilters,
  });

  const ratesActiveCount =
    (ratesPage.zoneFilter !== "ALL" ? 1 : 0) +
    (ratesPage.methodFilter !== "ALL" ? 1 : 0) +
    (ratesPage.vendorFilter !== "ALL" ? 1 : 0);

  const zonesSearchBar = (
    <ResponsiveSearchBar
      id="admin-shipping-zones-filter-search"
      value={page.search}
      placeholder="Search zones by name, state, or pincode prefix..."
      onChange={zonesResponsive.handleSearchInputChange}
      onClear={zonesResponsive.handleSearchClear}
      onOpenMobileFilters={zonesResponsive.handleOpenMobileSheet}
      showFilterButton={false}
      showShortcutHint
    />
  );

  const ratesSearchBar = (
    <ResponsiveSearchBar
      id="admin-shipping-rates-filter-search"
      value={ratesPage.search}
      placeholder="Search rates by zone, vendor, or method..."
      onChange={ratesResponsive.handleSearchInputChange}
      onClear={ratesResponsive.handleSearchClear}
      onOpenMobileFilters={ratesResponsive.handleOpenMobileSheet}
      activeFilterCount={ratesActiveCount}
      showShortcutHint
    />
  );

  const headerAction =
    activeTab === "zones" ? (
      <Button
        type="button"
        onClick={() => page.setIsCreateOpen(true)}
        className={styles.createButton}
      >
        <Plus className="size-4" aria-hidden />
        <span className={styles.createLabelMobile}>Add Zone</span>
        <span className={styles.createLabelDesktop}>
          {LABELS.addShippingZone}
        </span>
      </Button>
    ) : activeTab === "rates" ? (
      <Button
        type="button"
        onClick={() => ratesPage.setIsCreateOpen(true)}
        className={styles.createButton}
      >
        <Plus className="size-4" aria-hidden />
        <span className={styles.createLabelMobile}>Add Rate</span>
        <span className={styles.createLabelDesktop}>
          {shippingRatesLabels.addShippingRate}
        </span>
      </Button>
    ) : null;

  return (
    <AdminSectionTabs
      title={LABELS.shipping}
      defaultValue="zones"
      value={activeTab}
      onValueChange={setActiveTab}
      headerAction={headerAction}
      compactTabs
      tabsRight={
        activeTab === "zones"
          ? zonesSearchBar
          : activeTab === "rates"
            ? ratesSearchBar
            : undefined
      }
      tabs={[
        {
          value: "zones",
          label: LABELS.shippingZonesTab,
          content: (
            <div className={adminPagesStyles.stack5}>
              <AdminShippingZoneDialog
                open={page.isCreateOpen}
                onOpenChange={page.setIsCreateOpen}
                {...page.form}
              />
              <AdminDataPage
                title={page.title}
                titleLevel={2}
                hideTitle
                permission={page.permission}
                load={page.load}
                actions={page.actions}
                columnKeys={page.columnKeys}
              />
            </div>
          ),
        },
        {
          value: "rates",
          label: LABELS.shippingRatesTab,
          content: (
            <div className={adminPagesStyles.stack5}>
              <AdminShippingRateDialog
                open={ratesPage.isCreateOpen}
                onOpenChange={ratesPage.setIsCreateOpen}
                {...ratesPage.form}
              />
              <AdminShippingRatesFilters
                search={ratesPage.search}
                onSearchChange={ratesPage.setSearch}
                zoneId={ratesPage.zoneFilter}
                onZoneIdChange={ratesPage.setZoneFilter}
                method={ratesPage.methodFilter}
                onMethodChange={ratesPage.setMethodFilter}
                vendorId={ratesPage.vendorFilter}
                onVendorIdChange={ratesPage.setVendorFilter}
                zones={ratesPage.zones}
                vendors={ratesPage.vendors}
                hideSearchBar
                externalResponsive={ratesResponsive}
                onClear={ratesPage.onClearFilters}
              />
              <AdminDataPage
                title={ratesPage.title}
                titleLevel={2}
                hideTitle
                permission={ratesPage.permission}
                load={ratesPage.load}
                actions={ratesPage.actions}
                columnKeys={ratesPage.columnKeys}
              />
            </div>
          ),
        },
        {
          value: "redelivery",
          label: LABELS.redeliveryQueue,
          content: <RedeliveryQueuePanel />,
        },
        {
          value: "rto",
          label: LABELS.shippingRtoTab,
          content: <RtoQueuePanel />,
        },
      ]}
    />
  );
}
