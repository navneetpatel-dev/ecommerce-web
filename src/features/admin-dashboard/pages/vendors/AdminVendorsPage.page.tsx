"use client";

import { Plus, Store } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { ResponsiveSearchBar } from "@/shared/components/filters";
import { LABELS } from "@/shared/constants/labels";
import { AdminDataPage } from "../shared/AdminDataPage.page";
import { AdminCreateVendorDialog } from "./AdminCreateVendorPage/AdminCreateVendorDialog.component";
import { VendorApprovalQueue } from "./VendorApprovalQueue.page";
import { AdminSectionTabs } from "../../components/shared/AdminSectionTabs.component";
import { AdminListControlFilters } from "../../components/controls/AdminListControlFilters.component";
import { AdminVendorsFilters } from "../../components/vendors/AdminVendorsFilters.component";
import { useAdminVendorsPage } from "../../hooks/vendors/useAdminVendorsPage";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export function AdminVendorsPage({
  initialCreateOpen = false,
}: { initialCreateOpen?: boolean } = {}) {
  const page = useAdminVendorsPage(initialCreateOpen);

  const createVendorButton = (
    <RequirePermission permission={PERMISSIONS.VENDOR_MANAGE}>
      <Button
        type="button"
        onClick={page.openCreateDialog}
        className={styles.createButton}
      >
        <Plus className={styles.createIconMobile} aria-hidden />
        <Store className={styles.createIconDesktop} aria-hidden />
        <span className={styles.createLabelMobile}>Create</span>
        <span className={styles.createLabelDesktop}>Create Vendor</span>
      </Button>
    </RequirePermission>
  );

  const allVendorsSearchBar = (
    <ResponsiveSearchBar
      id="admin-vendors-filter-search"
      value={page.filters.search}
      placeholder="Search vendors..."
      onChange={page.filters.handleSearchInputChange}
      onClear={page.filters.handleSearchClear}
      onOpenMobileFilters={page.filters.handleOpenMobileSheet}
      activeFilterCount={page.filters.activeFilterCount}
      showShortcutHint
    />
  );

  const pendingVendorsSearchBar = (
    <ResponsiveSearchBar
      id="vendor-approval-filter-search"
      value={page.approvalQueue.search}
      placeholder="Search pending vendors..."
      onChange={page.pendingFilters.handleSearchInputChange}
      onClear={page.pendingFilters.handleSearchClear}
      onOpenMobileFilters={page.pendingFilters.handleOpenMobileSheet}
      activeFilterCount={page.approvalQueue.kycFilter ? 1 : 0}
      showShortcutHint
    />
  );

  const allVendorsPanel = (
    <div className={styles.pageStack}>
      {!page.showApprovalQueue ? allVendorsSearchBar : null}
      <AdminVendorsFilters
        status={page.filters.status}
        entityType={page.filters.entityType}
        kycVerified={page.filters.kycVerified}
        codEnabled={page.filters.codEnabled}
        payoutFrequency={page.filters.payoutFrequency}
        state={page.filters.state}
        createdFrom={page.filters.createdFrom}
        createdTo={page.filters.createdTo}
        activeFilterCount={page.filters.activeFilterCount}
        onStatusChange={page.filters.onStatusChange}
        onEntityTypeChange={page.filters.onEntityTypeChange}
        onKycVerifiedChange={page.filters.onKycVerifiedChange}
        onCodEnabledChange={page.filters.onCodEnabledChange}
        onPayoutFrequencyChange={page.filters.onPayoutFrequencyChange}
        onStateChange={page.filters.onStateChange}
        onCreatedFromChange={page.filters.onCreatedFromChange}
        onCreatedToChange={page.filters.onCreatedToChange}
        onClearFilters={page.filters.onClearFilters}
        desktopOpen={page.filters.desktopOpen}
        mobileSheetOpen={page.filters.mobileSheetOpen}
        onToggleDesktop={page.filters.handleToggleDesktop}
        onCloseMobileSheet={page.filters.handleCloseMobileSheet}
      />
      <AdminListControlFilters
        kind="vendor"
        tag={page.controlFilters.tag}
        restricted={page.controlFilters.restricted}
        onTagChange={page.controlFilters.onTagChange}
        onRestrictedChange={page.controlFilters.onRestrictedChange}
      />
      <AdminDataPage
        detailPresentation="vendor"
        title={page.title}
        permission={page.permission}
        load={page.load}
        actions={page.actions}
        columnKeys={page.columnKeys}
        hideTitle
        key={page.refreshNonce}
        fetchRowDetail={page.fetchDetail}
        onRowClick={page.onRowClick}
        exportActions={page.exportActions}
        selectable={page.selectable}
        bulkActions={page.bulkActions}
      />
    </div>
  );

  return (
    <RequirePermission permission={page.gatePermission}>
      <div className={styles.pageStack}>
        {page.createDialogOpen && (
          <AdminCreateVendorDialog onClose={page.closeCreateDialog} />
        )}

        {page.showApprovalQueue ? (
          <AdminSectionTabs
            title={page.title}
            defaultValue={page.defaultTab}
            value={page.activeTab}
            onValueChange={page.setActiveTab}
            headerAction={createVendorButton}
            compactTabs
            tabsRight={
              page.activeTab === "pending"
                ? pendingVendorsSearchBar
                : allVendorsSearchBar
            }
            tabs={[
              {
                value: "all",
                label: LABELS.allVendors,
                count: page.allCount,
                content: allVendorsPanel,
              },
              {
                value: "pending",
                label: LABELS.pendingReview,
                count: page.pendingCount,
                content: (
                  <VendorApprovalQueue
                    queue={page.approvalQueue}
                    filters={page.pendingFilters}
                    hideSearchBar
                  />
                ),
              },
            ]}
          />
        ) : (
          <>
            <header className={styles.headerRow}>
              <h1 className={styles.title}>{page.title}</h1>
              {createVendorButton}
            </header>
            {allVendorsPanel}
          </>
        )}
      </div>
    </RequirePermission>
  );
}
