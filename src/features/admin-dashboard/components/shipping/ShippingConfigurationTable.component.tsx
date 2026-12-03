import { AdminDataListView } from "../shared/AdminDataListView.component";
import type { useAdminShippingPage } from "../../hooks/shipping/useAdminShippingPage";
import type { useAdminShippingRatesPage } from "../../hooks/shipping/useAdminShippingRatesPage";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";

async function zoneDetails(row: AdminDataRow) {
  const { states, pincodePrefixes } = row;
  if (!Array.isArray(states) || !Array.isArray(pincodePrefixes)) return row;
  const coverage = pincodePrefixes.length
    ? "Matching pincode prefixes"
    : states.some(
          (state) => typeof state === "string" && state.toLowerCase() === "all",
        )
      ? "All states"
      : states.length
        ? "Selected states"
        : "No locations configured";
  return { ...row, coverage };
}

export function ShippingConfigurationTable({
  model,
  tableId,
}: {
  model:
    | ReturnType<typeof useAdminShippingPage>
    | ReturnType<typeof useAdminShippingRatesPage>;
  tableId: string;
}) {
  const { list, actions, columnKeys } = model;
  const isRates = tableId === "admin-shipping-rates";
  return (
    <AdminDataListView
      title=""
      detailPresentation={isRates ? "shippingRate" : "shippingZone"}
      fetchRowDetail={isRates ? undefined : zoneDetails}
      tableId={tableId}
      exportFilename={tableId}
      rows={list.query.data?.items ?? []}
      loading={list.loading}
      refreshing={list.refreshing}
      error={list.error}
      onRefresh={list.refresh}
      actions={actions}
      columnKeys={columnKeys}
      serverSorted
      {...list.pagination}
    />
  );
}
