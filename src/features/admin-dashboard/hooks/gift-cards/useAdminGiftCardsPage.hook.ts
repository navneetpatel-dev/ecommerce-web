"use client";

import { useCallback, useMemo } from "react";
import {
  useAdminGiftCards,
  useAdminResendGiftCard,
  useCancelGiftCard,
  useExtendGiftCardExpiry,
  useGiftCardLiability,
  useRetryGiftCardRefund,
} from "@/features/giftCards";
import { LABELS } from "@/shared/constants/labels";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { buildAdminGiftCardColumns } from "../../utils/gift-cards/adminGiftCardColumns";
import { useAdminGiftCardFilters } from "./useAdminGiftCardFilters.hook";

const PAGE_SIZE = 20;

/** The admin gift card list: filters, paging, liability totals and deactivation. */
export function useAdminGiftCardsPage() {
  const {
    page,
    setPage,
    status,
    expiringWithinDays,
    purchasedFrom,
    purchasedTo,
    minAmount,
    maxAmount,
    debouncedSearch,
    filters,
  } = useAdminGiftCardFilters();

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
    async (id: string, reason?: string) => {
      await resend.mutateAsync({ id, reason });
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
    filters,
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
