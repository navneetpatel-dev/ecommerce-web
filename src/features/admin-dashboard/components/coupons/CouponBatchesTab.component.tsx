"use client";

import { useState, useMemo, useCallback } from "react";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { DataTable } from "@/shared/components/DataTable";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { LABELS } from "@/shared/constants/labels";
import type { CouponBatch } from "@/shared/api/types";
import { useCouponBatches } from "../../hooks/coupons/useCouponBatches.hook";
import { buildCouponBatchColumns } from "../../constants/coupons/couponBatchColumns";
import { CouponBatchDetailDialog } from "./CouponsPageHeader/CouponBatchDetailDialog.component";
import { filterCouponBatches } from "../../utils/coupons/filterCouponBatches";
import { CouponBatchFilters } from "./CouponBatchFilters.component";
import { couponsPageHeaderStyles as styles } from "../../styles/coupons/couponsPageHeader.styles";

const PAGE_SIZE = 20;

interface CouponBatchesTabProps {
  /** Lists one batch's codes among the platform coupons. */
  onShowBatch?: (batch: { id: string; name: string } | null) => void;
  externalSearch?: string;
  onExternalSearchChange?: (value: string) => void;
  hideSearchBar?: boolean;
  externalResponsive?: ReturnType<typeof useResponsiveTableFilters>;
  expiryStatus?: string;
  onExpiryStatusChange?: (value: string) => void;
  redemptions?: string;
  onRedemptionsChange?: (value: string) => void;
  createdFrom?: string;
  onCreatedFromChange?: (value: string) => void;
  createdTo?: string;
  onCreatedToChange?: (value: string) => void;
  onClearFilters?: () => void;
}

export function CouponBatchesTab({
  onShowBatch,
  externalSearch,
  onExternalSearchChange,
  hideSearchBar = false,
  externalResponsive,
  expiryStatus: externalExpiry,
  onExpiryStatusChange,
  redemptions: externalRedemptions,
  onRedemptionsChange,
  createdFrom: externalFrom,
  onCreatedFromChange,
  createdTo: externalTo,
  onCreatedToChange,
  onClearFilters,
}: CouponBatchesTabProps) {
  const [batchDetail, setBatchDetail] = useState<CouponBatch | null>(null);
  const [internalSearch, setInternalSearch] = useState("");
  const [internalExpiry, setInternalExpiry] = useState("");
  const [internalRedemptions, setInternalRedemptions] = useState("");
  const [internalFrom, setInternalFrom] = useState("");
  const [internalTo, setInternalTo] = useState("");
  const [page, setPage] = useState(1);
  const [mountNow] = useState(() => Date.now());

  const search = externalSearch ?? internalSearch;
  const expiryStatus = externalExpiry ?? internalExpiry;
  const redemptions = externalRedemptions ?? internalRedemptions;
  const createdFrom = externalFrom ?? internalFrom;
  const createdTo = externalTo ?? internalTo;
  const debouncedSearch = useDebouncedValue(search.trim(), 350);

  const batches = useCouponBatches();
  const batchColumns = buildCouponBatchColumns();

  const filteredBatches = useMemo(() => {
    const list = batches.batches ?? [];
    return filterCouponBatches(list, {
      expiryStatus,
      redemptions,
      createdFrom,
      createdTo,
      debouncedSearch,
      mountNow,
    });
  }, [
    batches.batches,
    expiryStatus,
    redemptions,
    createdFrom,
    createdTo,
    debouncedSearch,
    mountNow,
  ]);

  const batchCount = filteredBatches.length;
  const totalPages = Math.max(1, Math.ceil(batchCount / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const paginatedBatches = useMemo(
    () => filteredBatches.slice(startIdx, startIdx + PAGE_SIZE),
    [filteredBatches, startIdx],
  );
  const isFiltered = Boolean(
    debouncedSearch || expiryStatus || redemptions || createdFrom || createdTo,
  );
  const pagination = useMemo(
    () => ({
      page: safePage,
      totalPages,
      total: batchCount,
      from: batchCount === 0 ? 0 : startIdx + 1,
      to: Math.min(startIdx + PAGE_SIZE, batchCount),
      isFiltered,
      onPageChange: setPage,
    }),
    [safePage, totalPages, batchCount, startIdx, isFiltered],
  );

  const handleClear = useCallback(() => {
    setPage(1);
    if (onClearFilters) {
      onClearFilters();
      return;
    }
    setInternalSearch("");
    setInternalExpiry("");
    setInternalRedemptions("");
    setInternalFrom("");
    setInternalTo("");
  }, [onClearFilters]);

  const closeBatchDetail = () => {
    setBatchDetail(null);
  };

  return (
    <section className={styles.batchesSection}>
      <CouponBatchFilters
        search={search}
        expiryStatus={expiryStatus}
        redemptions={redemptions}
        createdFrom={createdFrom}
        createdTo={createdTo}
        hideSearchBar={hideSearchBar}
        externalResponsive={externalResponsive}
        onSearchChange={(val) => {
          setPage(1);
          (onExternalSearchChange ?? setInternalSearch)(val);
        }}
        onExpiryStatusChange={(val) => {
          setPage(1);
          (onExpiryStatusChange ?? setInternalExpiry)(val);
        }}
        onRedemptionsChange={(val) => {
          setPage(1);
          (onRedemptionsChange ?? setInternalRedemptions)(val);
        }}
        onCreatedFromChange={(val) => {
          setPage(1);
          (onCreatedFromChange ?? setInternalFrom)(val);
        }}
        onCreatedToChange={(val) => {
          setPage(1);
          (onCreatedToChange ?? setInternalTo)(val);
        }}
        onClear={handleClear}
      />

      <DataTable
        title={LABELS.couponBatches}
        titleLevel={2}
        ariaLabel={LABELS.couponBatchesTableAria}
        columns={batchColumns}
        rows={paginatedBatches}
        loading={batches.isLoading}
        error={batches.isError ? LABELS.couldNotLoadData : undefined}
        onRefresh={batches.onRetry}
        pagination={pagination}
        emptyMessage={LABELS.noCouponBatches}
        getRowId={(row: CouponBatch) => row.id}
        showViewButton
        enableColumnVisibility
        enableDensityToggle
        enableExport
        exportFilename="coupon-batches"
        enableSorting
        enableFullscreen
        onRowClick={(row) => setBatchDetail(row)}
      />
      <CouponBatchDetailDialog
        batchDetail={batchDetail}
        onClose={closeBatchDetail}
        onShowBatch={onShowBatch}
      />
    </section>
  );
}
