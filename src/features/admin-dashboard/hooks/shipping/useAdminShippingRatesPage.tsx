"use client";

import { useCallback, useState } from "react";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { shippingRatesLabels } from "@/shared/constants/labels/shippingRates";
import {
  adminShippingApi,
  adminShippingKeys,
} from "@/features/admin-dashboard/api/shipping/shipping.api";
import { useShippingList } from "./useShippingList.hook";
import { AdminConfirmAction } from "../../components/shared/AdminConfirmAction.component";
import { AdminEditShippingRateAction } from "../../components/shipping/AdminEditShippingRateAction.component";
import { useShippingRateForm } from "./useShippingRateForm.hook";
import {
  type AdminShippingRateRecord,
  type ShippingZoneOption,
} from "../../types/shipping/shippingRateRecord.types";

export type { AdminShippingRateRecord, ShippingZoneOption };

const COLUMN_KEYS = [
  "zoneName",
  "method",
  "minWeightGrams",
  "maxWeightGrams",
  "price",
  "estimatedDays",
  "freeShippingThreshold",
  "vendorName",
];

export function useAdminShippingRatesPage(enabled: boolean) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const list = useShippingList({
    key: adminShippingKeys.rates,
    load: adminShippingApi.ratesPage,
    enabled,
  });
  const openCreate = () => setIsCreateOpen(true);
  const handleRateCreated = () => {
    setIsCreateOpen(false);
    void list.refresh();
  };
  const form = useShippingRateForm(handleRateCreated);

  const actions = useCallback(
    (row: AdminShippingRateRecord, reload: () => void) => {
      const repair = (value?: string) =>
        adminShippingApi
          .updateRate(String(row.id), { maxWeightGrams: Number(value) })
          .then(reload);
      return (
        <>
          {row.invalidWeightBand === true ? (
            <AdminConfirmAction
              label={shippingRatesLabels.repairWeightBand}
              title={shippingRatesLabels.repairWeightBand}
              description={shippingRatesLabels.repairWeightBandBody}
              requireReason
              reasonLabel={shippingRatesLabels.maxWeightGrams}
              reasonHint={shippingRatesLabels.repairWeightBandBody}
              reasonLimits={{ min: 1, max: 10 }}
              onConfirm={repair}
            />
          ) : row.id != null ? (
            <AdminEditShippingRateAction
              row={row}
              zones={[]}
              onSaved={reload}
            />
          ) : null}
          <AdminConfirmAction
            label={LABELS.delete}
            dialogVariant="danger"
            tone="danger"
            title={shippingRatesLabels.deleteShippingRate}
            description={shippingRatesLabels.deleteShippingRateConfirm}
            onConfirm={() =>
              adminShippingApi.deleteRate(String(row.id)).then(reload)
            }
          />
        </>
      );
    },
    [],
  );

  return {
    isCreateOpen,
    setIsCreateOpen,
    openCreate,
    list,
    form,
    title: shippingRatesLabels.shippingRates,
    permission: PERMISSIONS.SHIPPING_MANAGE,
    actions,
    columnKeys: COLUMN_KEYS,
  };
}
