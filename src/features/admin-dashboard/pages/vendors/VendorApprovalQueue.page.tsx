"use client";

import { ClipboardCheck } from "lucide-react";
import { EmptyState } from "@/shared/components/display/EmptyState.component";
import { FormFieldFrame } from "@/shared/components/forms";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { useVendorApprovalQueue } from "../../hooks/vendors/useVendorApprovalQueue.hook";
import { VendorApprovalTable } from "../../components/vendors/VendorApprovalTable.component";
import { LABELS } from "@/shared/constants/labels";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export interface VendorApprovalQueueProps {
  queue?: ReturnType<typeof useVendorApprovalQueue>;
  filters?: ReturnType<typeof useResponsiveTableFilters>;
  hideSearchBar?: boolean;
}

export function VendorApprovalQueue({
  queue: externalQueue,
  filters: externalFilters,
  hideSearchBar = false,
}: VendorApprovalQueueProps = {}) {
  const internalQueue = useVendorApprovalQueue();
  const queue = externalQueue ?? internalQueue;
  const internalFilters = useResponsiveTableFilters({
    onSearchChange: queue.onSearchChange,
    onClear: queue.onClear,
  });
  const filterState = externalFilters ?? internalFilters;

  if (
    !queue.isLoading &&
    queue.pagination.total === 0 &&
    !queue.search.trim() &&
    !queue.kycFilter
  ) {
    return (
      <EmptyState
        icon={ClipboardCheck}
        heading={LABELS.noPendingVendorApprovals}
        message={LABELS.vendorApprovalsEmptyHint}
      />
    );
  }

  const activeFilterCount = queue.kycFilter ? 1 : 0;

  const handleKycChange = (value: string) => {
    queue.onKycFilterChange(value === "__ALL__" ? "" : value);
  };

  return (
    <div className={styles.pageStack}>
      {!hideSearchBar ? (
        <ResponsiveSearchBar
          id="vendor-approval-filter-search"
          value={queue.search}
          placeholder="Search by vendor name, store, email..."
          onChange={filterState.handleSearchInputChange}
          onClear={filterState.handleSearchClear}
          onOpenMobileFilters={filterState.handleOpenMobileSheet}
          activeFilterCount={activeFilterCount}
        />
      ) : null}

      <ResponsiveFiltersPanel
        title="Filters"
        activeFilterCount={activeFilterCount}
        desktopOpen={filterState.desktopOpen}
        mobileSheetOpen={filterState.mobileSheetOpen}
        onToggleDesktop={filterState.handleToggleDesktop}
        onCloseMobileSheet={filterState.handleCloseMobileSheet}
        onClear={queue.onClear}
      >
        <div className={styles.filterGridTwo}>
          <FormFieldFrame
            label={LABELS.status}
            htmlFor="vendor-approval-filter-status"
          >
            <Select disabled value="PENDING">
              <SelectTrigger
                id="vendor-approval-filter-status"
                className={styles.filterSelectDisabled}
              >
                <SelectValue>Pending</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PENDING">Pending</SelectItem>
              </SelectContent>
            </Select>
          </FormFieldFrame>

          <FormFieldFrame
            label="KYC Status"
            htmlFor="vendor-approval-filter-kyc"
          >
            <Select
              value={queue.kycFilter || "__ALL__"}
              onValueChange={handleKycChange}
            >
              <SelectTrigger
                id="vendor-approval-filter-kyc"
                className={styles.filterSelectTrigger}
              >
                <SelectValue placeholder="All KYC Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="__ALL__">All KYC Statuses</SelectItem>
                <SelectItem value="COMPLETE">KYC Complete</SelectItem>
                <SelectItem value="INCOMPLETE">KYC Incomplete</SelectItem>
              </SelectContent>
            </Select>
          </FormFieldFrame>
        </div>
      </ResponsiveFiltersPanel>

      <VendorApprovalTable
        vendors={queue.vendors}
        loading={queue.isLoading}
        pagination={queue.pagination}
        onRefresh={queue.reload}
        onApprove={queue.onApprove}
        onReject={queue.onReject}
        isApproving={queue.isApproving}
        isRejecting={queue.isRejecting}
      />
    </div>
  );
}
