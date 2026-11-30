"use client";

import { useCallback, useMemo, useState, type ChangeEvent } from "react";
import {
  useAdminGiftCards,
  useAdminResendGiftCard,
  useCancelGiftCard,
  useExtendGiftCardExpiry,
  useGiftCardLiability,
  useRetryGiftCardRefund,
  type GiftCardStatus,
} from "@/features/giftCards";
import { LABELS } from "@/shared/constants/labels";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { buildAdminGiftCardColumns } from "../../utils/gift-cards/adminGiftCardColumns";
import { ALL_GIFT_CARD_STATUSES } from "../../constants/gift-cards/giftCardStatuses";

const PAGE_SIZE = 20;

/** The admin gift card list: filters, paging, liability totals and deactivation. */
export function useAdminGiftCardsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<GiftCardStatus | "">("");
  const [expiringWithinDays, setExpiringWithinDays] = useState("ALL");
  const [purchasedFrom, setPurchasedFrom] = useState("");
  const [purchasedTo, setPurchasedTo] = useState("");
  const [minAmount, setMinAmount] = useState<number | undefined>();
  const [maxAmount, setMaxAmount] = useState<number | undefined>();
  const debouncedSearch = useDebouncedValue(search.trim(), 350);

  const list = useAdminGiftCards({
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
    status: status || undefined,
    expiringWithinDays:
      expiringWithinDays !== "ALL" ? Number(expiringWithinDays) : undefined,
    purchasedFrom: purchasedFrom || undefined,
    purchasedTo: purchasedTo || undefined,
    minAmount,
    maxAmount,
  });
  const liability = useGiftCardLiability();
  const cancel = useCancelGiftCard();
  const retryRefund = useRetryGiftCardRefund();
  const resend = useAdminResendGiftCard();
  const extendExpiry = useExtendGiftCardExpiry();

  const handleSearchChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setSearch(event.target.value);
      setPage(1);
    },
    [],
  );

  const handleStatusChange = useCallback((value: string) => {
    setStatus(
      value === ALL_GIFT_CARD_STATUSES ? "" : (value as GiftCardStatus),
    );
    setPage(1);
  }, []);

  const handleExpiringWithinDaysChange = useCallback((value: string) => {
    setExpiringWithinDays(value);
    setPage(1);
  }, []);

  const handlePurchasedFromChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setPurchasedFrom(event.target.value);
      setPage(1);
    },
    [],
  );

  const handlePurchasedToChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setPurchasedTo(event.target.value);
      setPage(1);
    },
    [],
  );

  const handleMinAmountChange = useCallback((value: number | undefined) => {
    setMinAmount(value);
    setPage(1);
  }, []);

  const handleMaxAmountChange = useCallback((value: number | undefined) => {
    setMaxAmount(value);
    setPage(1);
  }, []);

  const handleClear = useCallback(() => {
    setSearch("");
    setStatus("");
    setExpiringWithinDays("ALL");
    setPurchasedFrom("");
    setPurchasedTo("");
    setMinAmount(undefined);
    setMaxAmount(undefined);
    setPage(1);
  }, []);

  const handleDeactivate = useCallback(
    async (id: string, reason?: string, refund = false) => {
      await cancel.mutateAsync({ id, reason: reason ?? "", refund });
      notifySuccess(
        refund
          ? "Gift card cancelled and Razorpay refund processed"
          : LABELS.giftCardDeactivated,
      );
    },
    [cancel],
  );

  const handleRetryRefund = useCallback(
    async (id: string) => {
      await retryRefund.mutateAsync(id);
      notifySuccess("Razorpay refund retried");
    },
    [retryRefund],
  );

  const handleResend = useCallback(
    async (id: string, recipientEmail?: string, reason?: string) => {
      await resend.mutateAsync({ id, recipientEmail, reason });
      notifySuccess("Gift card email resent");
    },
    [resend],
  );

  const handleExtendExpiry = useCallback(
    async (id: string, expiresAt: string, reason: string) => {
      await extendExpiry.mutateAsync({ id, expiresAt, reason });
      notifySuccess("Gift card expiry updated");
    },
    [extendExpiry],
  );

  const columns = useMemo(() => buildAdminGiftCardColumns(), []);
  const totals = liability.data;
  const data = list.data;

  return {
    columns,
    rows: data?.items ?? [],
    loading: list.isLoading,
    refreshing: list.isFetching && !list.isLoading,
    error: list.error
      ? getApiErrorMessage(list.error, LABELS.genericActionFailed)
      : null,
    pagination: data
      ? {
          page: data.page,
          totalPages: data.totalPages,
          total: data.total,
          onPageChange: setPage,
        }
      : undefined,
    filters: {
      search,
      status: status || ALL_GIFT_CARD_STATUSES,
      expiringWithinDays,
      purchasedFrom,
      purchasedTo,
      minAmount,
      maxAmount,
      onSearchChange: handleSearchChange,
      onStatusChange: handleStatusChange,
      onExpiringWithinDaysChange: handleExpiringWithinDaysChange,
      onPurchasedFromChange: handlePurchasedFromChange,
      onPurchasedToChange: handlePurchasedToChange,
      onMinAmountChange: handleMinAmountChange,
      onMaxAmountChange: handleMaxAmountChange,
      onClear: handleClear,
    },
    metrics: totals
      ? {
          outstanding: formatInr(totals.outstanding),
          outstandingCount: String(totals.outstandingCount),
          issued: formatInr(totals.issued),
          redeemed: formatInr(totals.redeemed),
          expired: formatInr(totals.expired),
          cancelled: formatInr(totals.cancelled),
          expiringSoon: `${formatInr(totals.expiringSoonAmount)} (${totals.expiringSoonCount})`,
          redemptionRate: `${totals.redemptionRatePct}%`,
        }
      : null,
    handleDeactivate,
    handleRetryRefund,
    handleResend,
    handleExtendExpiry,
    refresh: () => {
      void list.refetch();
      void liability.refetch();
    },
  };
}
