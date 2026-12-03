import type { InfiniteSingleSelectPageQuery } from "@/shared/types/infinite-single-select/types";
import { useQuery } from "@tanstack/react-query";
import {
  adminShippingApi,
  adminShippingKeys,
} from "../../api/shipping/shipping.api";
import type { ShippingZoneOption } from "../../types/shipping/shippingRateRecord.types";

export function useShippingZonePicker(
  value: string,
  current?: ShippingZoneOption,
) {
  const selected = useQuery({
    queryKey: [...adminShippingKeys.zoneOptions, value],
    queryFn: ({ signal }) =>
      adminShippingApi.zones({ id: value, limit: 1 }, signal),
    enabled: Boolean(value && current?.id !== value),
    staleTime: 30_000,
  });
  const item = selected.data?.items[0];
  const pinned =
    current?.id === value
      ? current
      : item
        ? { id: String(item.id), name: String(item.name) }
        : null;
  return pinned ? { id: pinned.id, label: pinned.name } : null;
}

export async function fetchShippingZoneOptions({
  search,
  page,
  limit,
  signal,
}: InfiniteSingleSelectPageQuery) {
  const result = await adminShippingApi.zones({ search, page, limit }, signal);
  return {
    ...result,
    items: result.items.map((row) => ({
      id: String(row.id),
      label: String(row.name ?? row.id),
    })),
  };
}
