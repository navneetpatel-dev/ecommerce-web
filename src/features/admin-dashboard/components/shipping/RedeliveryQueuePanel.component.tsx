"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Truck } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/shared/components/DataTable";
import { LABELS } from "@/shared/constants/labels";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { usePermissions } from "@/shared/hooks/auth/usePermissions.hook";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import {
  adminShippingApi,
  adminShippingKeys,
  type PendingRedelivery,
} from "../../api/shipping/shipping.api";

const columns: DataTableColumn<PendingRedelivery>[] = [
  { id: "tracking", header: LABELS.trackingNumber, accessor: "trackingNumber" },
  { id: "carrier", header: LABELS.carrier, accessor: "carrier" },
  {
    id: "slot",
    header: LABELS.redeliveryWindow,
    accessor: "preferredRedeliverySlot",
  },
];
const getRowId = (row: PendingRedelivery) => row.id;

function useRedeliveryQueue() {
  const queryClient = useQueryClient();
  const { hasPermission } = usePermissions();
  const visible = hasPermission(PERMISSIONS.ORDER_MANAGE);
  const query = useQuery({
    queryKey: adminShippingKeys.redeliveryQueue,
    queryFn: adminShippingApi.redeliveries,
    enabled: visible,
    refetchInterval: 30_000,
  });
  const confirm = async (row: PendingRedelivery) => {
    try {
      await adminShippingApi.confirmRedelivery(
        row.id,
        row.preferredRedeliverySlot,
      );
    } finally {
      await queryClient.invalidateQueries({
        queryKey: adminShippingKeys.redeliveryQueue,
      });
    }
  };
  return { visible, query, confirm };
}

export function RedeliveryQueuePanel() {
  const { visible, query, confirm } = useRedeliveryQueue();
  if (!visible) return null;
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
    <DataTable
      ariaLabel={LABELS.redeliveryQueue}
      columns={columns}
      rows={query.data ?? []}
      actions={renderActions}
      getRowId={getRowId}
      loading={query.isPending}
      emptyMessage={
        query.isError
          ? LABELS.redeliveryQueueError
          : LABELS.redeliveryQueueEmpty
      }
    />
  );
}
