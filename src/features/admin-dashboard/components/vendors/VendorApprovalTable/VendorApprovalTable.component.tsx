"use client";

import { useCallback } from "react";
import {
  DataTable,
  type DataTablePaginationProps,
} from "@/shared/components/DataTable";
import { LABELS } from "@/shared/constants/labels";
import { useVendorApprovalTableColumns } from "../../../hooks/vendors/useVendorApprovalTableColumns.hook";
import { VendorApprovalRowActions } from "./VendorApprovalRowActions.component";
import { vendorsApi } from "@/features/vendors";

interface Vendor {
  id: string;
  businessName: string;
  slug: string;
  kycComplete?: boolean;
}

export interface VendorApprovalTableProps {
  vendors: Vendor[];
  onApprove: (id: string, commissionRate?: number) => void | Promise<unknown>;
  onReject: (id: string, reason: string) => void | Promise<unknown>;
  isApproving?: boolean;
  isRejecting?: boolean;
  loading?: boolean;
  onRefresh?: () => void;
  pagination?: DataTablePaginationProps;
}

export function VendorApprovalTable({
  vendors,
  onApprove,
  onReject,
  isApproving = false,
  isRejecting = false,
  loading = false,
  onRefresh,
  pagination,
}: VendorApprovalTableProps) {
  const columns = useVendorApprovalTableColumns();
  const rowBusy = isApproving || isRejecting;

  const getRowId = useCallback((row: Vendor) => row.id, []);

  const fetchRowDetail = useCallback(
    async (row: Vendor) =>
      (await vendorsApi.getById(row.id)) as unknown as Record<string, unknown>,
    [],
  );

  const renderActions = useCallback(
    (v: Vendor) => (
      <VendorApprovalRowActions
        vendor={v}
        rowBusy={rowBusy}
        onApprove={onApprove}
        onReject={onReject}
        onRefresh={onRefresh}
      />
    ),
    [rowBusy, onApprove, onReject, onRefresh],
  );

  return (
    <DataTable
      detailPresentation="vendorApproval"
      ariaLabel={LABELS.vendorApprovalTableAria}
      columns={columns}
      rows={vendors}
      loading={loading}
      onRefresh={onRefresh}
      getRowId={getRowId}
      pagination={pagination}
      actions={renderActions}
      fetchRowDetail={fetchRowDetail}
      tableId="admin-vendor-approvals"
      enableColumnVisibility
      enableDensityToggle
      enableExport
      enableSorting
      enableFullscreen
    />
  );
}
