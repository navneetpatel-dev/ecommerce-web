import { useQueryClient } from "@tanstack/react-query";
import {
  adminShippingApi,
  adminShippingKeys,
  type PendingRedelivery,
} from "../../api/shipping/shipping.api";
import { useShippingList } from "./useShippingList.hook";

export function useRedeliveryQueue(enabled: boolean) {
  const queryClient = useQueryClient();
  const list = useShippingList({
    key: adminShippingKeys.redeliveryQueue,
    load: adminShippingApi.redeliveries,
    enabled,
    refetchInterval: enabled ? 30_000 : false,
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
  return { list, confirm };
}
