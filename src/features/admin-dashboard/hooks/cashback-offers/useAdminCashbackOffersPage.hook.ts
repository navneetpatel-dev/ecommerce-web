"use client";

import { useCallback, useMemo, useState } from "react";
import {
  useAdminCashbackOffers,
  useDeleteCashbackOffer,
} from "@/features/cashback";
import { LABELS } from "@/shared/constants/labels";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { useUrlFilterParams } from "@/shared/hooks/navigation/useUrlFilterParams.hook";
import { buildCashbackOfferColumns } from "../../utils/cashback-offers/cashbackOfferColumns";

const PAGE_SIZE = 20;

type CashbackFilterKey =
  "search" | "status" | "state" | "paymentMethod" | "startsFrom" | "endsTo";

const CASHBACK_FILTER_KEYS: CashbackFilterKey[] = [
  "status",
  "state",
  "paymentMethod",
  "startsFrom",
  "endsTo",
];

/** Admin list of platform cashback offers, with server-side filters, paging and delete. */
export function useAdminCashbackOffersPage() {
  const [page, setPage] = useState(1);
  const urlFilters = useUrlFilterParams<CashbackFilterKey>({ search: ["q"] });
  const search = urlFilters.get("search");
  const status = urlFilters.get("status");
  const state = urlFilters.get("state");
  const paymentMethod = urlFilters.get("paymentMethod");
  const startsFrom = urlFilters.get("startsFrom");
  const endsTo = urlFilters.get("endsTo");

  const debouncedSearch = useDebouncedValue(search.trim(), 350);

  const isActive =
    status === "ACTIVE" ? "true" : status === "INACTIVE" ? "false" : undefined;

  const list = useAdminCashbackOffers({
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
    isActive,
    state: state || undefined,
    paymentMethod: paymentMethod || undefined,
    startsFrom: startsFrom || undefined,
    endsTo: endsTo || undefined,
  });

  const remove = useDeleteCashbackOffer();
  const columns = useMemo(() => buildCashbackOfferColumns(), []);
  const data = list.data;

  const activeCount = [status, state, paymentMethod, startsFrom, endsTo].filter(
    Boolean,
  ).length;

  const setFilter = (key: CashbackFilterKey) => (value: string) => {
    urlFilters.set(key)(value);
    setPage(1);
  };

  const handleClear = () => {
    urlFilters.clearAll(CASHBACK_FILTER_KEYS);
    setPage(1);
  };

  const handleDelete = useCallback(
    async (id: string) => {
      await remove.mutateAsync(id);
      notifySuccess(LABELS.cashbackOfferDeleted);
    },
    [remove],
  );

  return {
    columns,
    rows: data?.items ?? [],
    loading: list.isLoading,
    refreshing: list.isFetching && !list.isLoading,
    error: list.error
      ? getApiErrorMessage(list.error, LABELS.genericActionFailed)
      : null,
    onRefresh: list.refetch,
    pagination: data
      ? {
          page: data.page,
          totalPages: data.totalPages,
          total: data.total,
          from: data.total ? (data.page - 1) * data.limit + 1 : 0,
          to: Math.min(data.page * data.limit, data.total),
          onPageChange: setPage,
        }
      : undefined,
    filters: {
      search,
      status,
      state,
      paymentMethod,
      startsFrom,
      endsTo,
      activeCount,
      onSearchChange: setFilter("search"),
      onStatusChange: setFilter("status"),
      onStateChange: setFilter("state"),
      onPaymentMethodChange: setFilter("paymentMethod"),
      onStartsFromChange: setFilter("startsFrom"),
      onEndsToChange: setFilter("endsTo"),
      onClear: handleClear,
    },
    handleDelete,
  };
}
