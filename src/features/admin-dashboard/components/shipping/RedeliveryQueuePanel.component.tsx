"use client";

import { Truck } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/shared/components/DataTable";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import type { PendingRedelivery } from "../../api/shipping/shipping.api";
import type { useRedeliveryQueue } from "../../hooks/shipping/useRedeliveryQueue.hook";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";
import { ShippingListFilters } from "./ShippingListFilters.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";

const columns: DataTableColumn<PendingRedelivery>[] = [
  { id: "tracking", header: LABELS.trackingNumber, accessor: "trackingNumber" },
  { id: "carrier", header: LABELS.carrier, accessor: "carrier" },
  {
    id: "vendor",
    header: "Vendor",
    cell: (row) => row.subOrder?.vendor?.businessName ?? "—",
  },
  {
    id: "status",
    header: LABELS.status,
    cell: (row) => <StatusBadge status={row.status} />,
    exportValue: (row) => row.status.replace(/_/g, " "),
  },
  {
    id: "attempts",
    header: LABELS.flagsFailedAttempts,
    accessor: "failedAttemptCount",
  },
  {
    id: "slot",
    header: LABELS.redeliveryWindow,
    accessor: "preferredRedeliverySlot",
  },
];
const getRowId = (row: PendingRedelivery) => row.id;
const getRowDetail = async (row: PendingRedelivery) => ({
  ...row,
  vendorName: row.subOrder?.vendor?.businessName,
});

export function RedeliveryQueuePanel({
  model,
}: {
  model: ReturnType<typeof useRedeliveryQueue>;
}) {
  const { list, confirm } = model;
  const renderActions = (row: PendingRedelivery) => {
    const confirmBooking = () => confirm(row);
    return (
      <AdminConfirmAction
        label={LABELS.redeliveryConfirmCarrier}
        title={LABELS.redeliveryConfirmCarrier}
        description={formatLabel(LABELS.redeliveryConfirmCarrierBody, {
          slot: row.preferredRedeliverySlot,
          trackingNumber: row.trackingNumber,
        })}
        icon={Truck}
        onConfirm={confirmBooking}
      />
    );
  };

  return (
    <div className={styles.pageStack}>
      <ShippingListFilters tab="redelivery" list={list} />
      <DataTable
        detailPresentation="redelivery"
        fetchRowDetail={getRowDetail}
        ariaLabel={LABELS.redeliveryQueue}
        columns={columns}
        rows={list.query.data?.items ?? []}
        actions={renderActions}
        getRowId={getRowId}
        loading={list.loading}
        refreshing={list.refreshing}
        error={list.error}
        onRefresh={list.refresh}
        pagination={list.pagination}
        emptyMessage={LABELS.redeliveryQueueEmpty}
        tableId="admin-redelivery-queue"
        enableExport
        exportFilename="admin-redelivery-queue"
        enableColumnVisibility
        enableDensityToggle
      />
    </div>
  );
}
