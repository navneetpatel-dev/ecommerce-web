import { useCallback, useEffect, useState } from "react";
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type { PaginatedList } from "@/shared/api/client/pagination";
import { DEFAULT_PAGE_LIMIT } from "@/shared/constants/pagination/pagination";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import type { ShippingFilterValues } from "../../types/shipping/shippingListFilters.types";

export type ShippingListParams = Record<string, string | number | undefined> & {
  page: number;
  limit: number;
};

export function useShippingList<T, Result extends PaginatedList<T>>({
  key,
  load,
  enabled,
  refetchInterval,
}: {
  key: readonly string[];
  load: (params: ShippingListParams, signal?: AbortSignal) => Promise<Result>;
  enabled: boolean;
  refetchInterval?: number | false;
}) {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<ShippingFilterValues>({});
  const [position, setPosition] = useState<{
    page: number;
    criteria: ShippingFilterValues;
  } | null>(null);
  const criteria = useDebouncedValue(filters, 300);
  const page = position?.criteria === criteria ? position.page : 1;
  const error = validateRanges(filters);
  useEffect(() => {
    if (!enabled) void queryClient.cancelQueries({ queryKey: key });
  }, [enabled, key, queryClient]);
  const params = { ...normalize(criteria), page, limit: DEFAULT_PAGE_LIMIT };

  const query = useQuery({
    queryKey: [...key, params],
    queryFn: ({ signal }) => load(params, signal),
    enabled: enabled && !error,
    staleTime: 15_000,
    placeholderData: keepPreviousData,
    refetchInterval,
  });

  const onPageChange = (next: number) => setPosition({ page: next, criteria });
  const data = query.data;
  if (data && !query.isPlaceholderData && page > data.totalPages) {
    setPosition({ page: data.totalPages, criteria });
  }

  const onFilterChange = (name: string, value: string) => {
    setFilters((current) => ({ ...current, [name]: value }));
  };
  const onSearchChange = (value: string) => onFilterChange("search", value);
  const onClear = () => setFilters({});
  const responsive = useResponsiveTableFilters({ onSearchChange, onClear });
  const refresh = useCallback(
    () => queryClient.invalidateQueries({ queryKey: key }),
    [key, queryClient],
  );
  const total = data?.total ?? 0;
  const current = data?.page ?? page;
  const offset = (current - 1) * DEFAULT_PAGE_LIMIT;
  const count = data?.items.length ?? 0;

  return {
    query,
    filters,
    onFilterChange,
    onClear,
    responsive,
    refresh,
    activeCount: Object.entries(filters).filter(
      ([name, value]) => name !== "search" && value.trim(),
    ).length,
    invalidFilters: Boolean(error),
    error:
      error ??
      (query.isError
        ? getApiErrorMessage(query.error, "Could not load shipping records.")
        : null),
    loading: !error && query.isPending,
    refreshing: query.isFetching && !query.isPending,
    params,
    pagination: {
      page: current,
      total,
      totalPages: data?.totalPages ?? 1,
      from: count ? offset + 1 : 0,
      to: count ? offset + count : 0,
      onPageChange,
    },
  };
}

function normalize(filters: ShippingFilterValues) {
  return Object.fromEntries(
    Object.entries(filters).flatMap(([key, value]) =>
      value.trim() ? [[key, value.trim()]] : [],
    ),
  );
}

function validateRanges(filters: ShippingFilterValues) {
  const { from, to, minPrice, maxPrice } = filters;
  if (from && to && from > to)
    return "End date must be on or after the start date.";
  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
    return "Maximum rate must be at least the minimum rate.";
  }
  return null;
}
