"use client";

import { useCallback, type ReactNode } from "react";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { returnsApi } from "@/features/returns";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { useUrlFilterParams } from "@/shared/hooks/navigation/useUrlFilterParams.hook";
import { VendorReturnPhotosCell } from "@/features/vendor-dashboard";
import { buildReturnRowActions } from "../../utils/returns/returnRowActions";
import type { AdminDataRow } from "../shared/useAdminDataList.hook";
import type { ColumnPresentation } from "../shared/useAdminDataListView.hook";
import type { AdminListPageModel } from "../../types/shared/adminListPage.types";
import type { AdminReturnsFiltersProps } from "../../components/returns/AdminReturnsFilters.component";

export type AdminReturnsPageModel = AdminListPageModel & {
  filters: AdminReturnsFiltersProps;
  cellOverrides: Record<string, (row: AdminDataRow) => ReactNode>;
  columnPresentation: ColumnPresentation;
};

const returnColumnPresentation: ColumnPresentation = {
  photoCount: { exportValue: (row) => Number(row.photoCount ?? 0) },
};

type ReturnFilterKey =
  "search" | "status" | "type" | "reasonCode" | "createdFrom" | "createdTo";

const RETURN_FILTER_KEYS: ReturnFilterKey[] = [
  "search",
  "status",
  "type",
  "reasonCode",
  "createdFrom",
  "createdTo",
];

export function useAdminReturnsPage(): AdminReturnsPageModel {
  const urlFilters = useUrlFilterParams<ReturnFilterKey>({ search: ["q"] });
  const search = urlFilters.get("search");
  const status = urlFilters.get("status");
  const type = urlFilters.get("type");
  const reasonCode = urlFilters.get("reasonCode");
  const createdFrom = urlFilters.get("createdFrom");
  const createdTo = urlFilters.get("createdTo");
  const debouncedSearch = useDebouncedValue(search.trim(), 350);

  const load = useCallback(
    ({ page, limit }: { page: number; limit: number }) =>
      returnsApi.listAdmin({
        page,
        limit,
        status: status || undefined,
        type: type || undefined,
        reasonCode: reasonCode || undefined,
        createdFrom: createdFrom || undefined,
        createdTo: createdTo || undefined,
        search: debouncedSearch || undefined,
      }),
    [debouncedSearch, status, type, reasonCode, createdFrom, createdTo],
  );

  const onClear = useCallback(() => {
    urlFilters.clearAll(RETURN_FILTER_KEYS);
  }, [urlFilters]);

  const actions = useCallback(
    (row: AdminDataRow, reload: () => void) =>
      buildReturnRowActions(row, reload),
    [],
  );

  const fetchDetail = useCallback(
    async (row: AdminDataRow) =>
      (await returnsApi.get(String(row.id))) as unknown as Record<
        string,
        unknown
      >,
    [],
  );

  return {
    title: LABELS.returnsRefunds,
    permission: PERMISSIONS.ORDER_REFUND,
    load,
    actions,
    fetchDetail,
    columnPresentation: returnColumnPresentation,
    cellOverrides: {
      photoCount: (row) => (
        <VendorReturnPhotosCell
          returnId={String(row.id)}
          productName={String(row.productName ?? LABELS.thisItem)}
          photoCount={Number(row.photoCount ?? 0)}
        />
      ),
    },
    columnKeys: [
      "returnReference",
      "orderReference",
      "productName",
      "customerName",
      "reasonCode",
      "type",
      "status",
      "refundStatus",
      "disputeStatus",
      "photoCount",
      "refundAmount",
      "creditNoteNumber",
      "debitNoteNumber",
      "createdAt",
    ],
    filters: {
      search,
      status,
      type,
      reasonCode,
      createdFrom,
      createdTo,
      onSearchChange: urlFilters.set("search"),
      onStatusChange: urlFilters.set("status"),
      onTypeChange: urlFilters.set("type"),
      onReasonCodeChange: urlFilters.set("reasonCode"),
      onCreatedFromChange: urlFilters.set("createdFrom"),
      onCreatedToChange: urlFilters.set("createdTo"),
      onClear,
    },
  };
}
