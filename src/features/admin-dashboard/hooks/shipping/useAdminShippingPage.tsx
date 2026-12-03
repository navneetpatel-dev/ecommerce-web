"use client";

import { useState, useCallback, type FormEvent, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useShippingList } from "./useShippingList.hook";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import {
  adminShippingApi,
  adminShippingKeys,
} from "@/features/admin-dashboard/api/shipping/shipping.api";
import { AdminConfirmAction } from "../../components/shared/AdminConfirmAction.component";
import { AdminEditShippingZoneAction } from "../../components/shipping/AdminEditShippingZoneAction.component";
import { adminRowLabel } from "../../utils/shared/adminRowLabel";
import { parseCsv } from "../../utils/shipping/csvField";
import type { AdminDataRow } from "../shared/useAdminDataList.hook";

export function useAdminShippingPage(enabled: boolean) {
  const queryClient = useQueryClient();
  const invalidateZones = useCallback(
    () =>
      queryClient.invalidateQueries({
        queryKey: adminShippingKeys.zoneOptions,
      }),
    [queryClient],
  );
  const [name, setName] = useState("");
  const [states, setStates] = useState("");
  const [pincodePrefixes, setPincodePrefixes] = useState("");
  const [createError, setCreateError] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const list = useShippingList({
    key: adminShippingKeys.zones,
    load: adminShippingApi.zones,
    enabled,
  });
  const refresh = list.refresh;
  const openCreate = () => setIsCreateOpen(true);

  const handleCreate = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      if (!name.trim()) return;
      setCreateError(null);
      try {
        await adminShippingApi.createZone({
          name: name.trim(),
          states: parseCsv(states),
          pincodePrefixes: parseCsv(pincodePrefixes),
        });
        setName("");
        setStates("");
        setPincodePrefixes("");
        setIsCreateOpen(false);
        void refresh();
        void invalidateZones();
      } catch (err) {
        setCreateError(
          getApiErrorMessage(err, LABELS.couldNotCreateShippingZone),
        );
      }
    },
    [name, states, pincodePrefixes, invalidateZones, refresh],
  );

  const actions = useCallback(
    (row: AdminDataRow, reload: () => void): ReactNode => {
      const onSaved = () => {
        void invalidateZones();
        reload();
      };
      const deleteZone = () =>
        adminShippingApi.deleteZone(String(row.id)).then(onSaved);

      const label = adminRowLabel(row);
      return (
        <>
          <AdminEditShippingZoneAction row={row} onSaved={onSaved} />
          <AdminConfirmAction
            label={LABELS.delete}
            dialogVariant="danger"
            title={LABELS.confirmDeleteShippingTitle}
            description={formatLabel(LABELS.confirmDeleteShippingBody, {
              name: label,
            })}
            onConfirm={deleteZone}
          />
        </>
      );
    },
    [invalidateZones],
  );

  return {
    isCreateOpen,
    setIsCreateOpen,
    openCreate,
    list,
    form: {
      name,
      states,
      pincodePrefixes,
      createError,
      onNameChange: setName,
      onStatesChange: setStates,
      onPincodePrefixesChange: setPincodePrefixes,
      onSubmit: handleCreate,
    },
    title: LABELS.shipping,
    permission: PERMISSIONS.SHIPPING_MANAGE,
    actions,
    columnKeys: ["name", "states", "pincodePrefixes"],
  };
}
