"use client";

import { DataTable } from "@/shared/components/DataTable";
import { LABELS } from "@/shared/constants/labels";
import {
  adminShippingApi,
  type RtoQueueShipment,
} from "../../../api/shipping/shipping.api";
import { adminHeaderLayoutStyles as styles } from "../../../styles/shared/adminHeaderLayout.styles";
import { rtoQueuePanelStyles } from "../../../styles/shipping/rtoQueuePanel.styles";
import type { useRtoQueuePanel } from "../../../hooks/shipping/useRtoQueuePanel.hook";
import { ShippingListFilters } from "../ShippingListFilters.component";
import { RtoQueueExport } from "./RtoQueueExport.component";

const getRowId = (row: RtoQueueShipment) => row.id;
const getRowDetail = async (row: RtoQueueShipment) => ({
  vendorName: row.subOrder?.vendor?.businessName,
  ...(await adminShippingApi.rtoDetail(row.id)),
});

export function RtoQueuePanel({
  model,
}: {
  model: ReturnType<typeof useRtoQueuePanel>;
}) {
  const { list, columns, renderActions, pendingBadge } = model;
  return (
    <div className={styles.pageStack}>
      <ShippingListFilters tab="rto" list={list} />
      <DataTable
        detailPresentation="rto"
        ariaLabel={LABELS.rtoQueueTableAria}
        columns={columns}
        rows={list.query.data?.items ?? []}
        actions={renderActions}
        getRowId={getRowId}
        loading={list.loading}
        refreshing={list.refreshing}
        error={list.error}
        onRefresh={list.refresh}
        pagination={list.pagination}
        emptyMessage={LABELS.rtoQueueEmpty}
        fetchRowDetail={getRowDetail}
        toolbar={
          <>
            {pendingBadge ? (
              <span className={rtoQueuePanelStyles.badge}>{pendingBadge}</span>
            ) : null}
            <RtoQueueExport list={list} columns={columns} />
          </>
        }
        rowDetails
        showViewButton
        tableId="admin-rto-queue"
        enableColumnVisibility
        enableDensityToggle
        enableFullscreen
      />
    </div>
  );
}
