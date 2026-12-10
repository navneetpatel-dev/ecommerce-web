import { useMemo } from "react";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { formatDate } from "@/shared/utils/formatting/formatDate";
import type { PayoutEntry } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";

export interface PayoutRowViewModel {
  record?: object;
  id: string;
  status: string;
  periodLabel: string;
  amountLabel: string;
  /** What the amount is made of, as the API returned it; null for older payouts. */
  breakdownLabel: string | null;
  breakdown?: PayoutBreakdown;
  detailsLabel: string;
}

interface PayoutBreakdown {
  gross: string;
  tds: string;
  gst: string;
  adjustments: string;
}

function formatPayoutBreakdown(
  payout: PayoutEntry,
): PayoutBreakdown | undefined {
  if (payout.grossAmount == null) return undefined;
  return {
    gross: formatInr(payout.grossAmount),
    tds: formatInr(payout.tdsAmount),
    gst: formatInr(payout.commissionGstAmount),
    adjustments: formatInr(payout.adjustmentAmount),
  };
}

function presentPayout(payout: PayoutEntry): PayoutRowViewModel {
  const breakdown = formatPayoutBreakdown(payout);
  return {
    id: payout.id,
    record: payout,
    status: payout.status,
    periodLabel: formatPayoutPeriod(payout),
    amountLabel: formatInr(payout.amount),
    breakdown,
    breakdownLabel: breakdown
      ? formatLabel(LABELS.payoutBreakdownNote, { ...breakdown })
      : null,
    detailsLabel: formatPayoutDetails(payout),
  };
}

function formatPayoutPeriod(payout: PayoutEntry): string {
  const start = formatDate(payout.periodStart);
  const end = formatDate(payout.periodEnd);
  return `${start} – ${end}`;
}

function formatPayoutDetails(payout: PayoutEntry): string {
  if (payout.status === "PAID" && payout.paymentReferenceNumber) {
    const method = payout.paymentMethod ?? "Transfer";
    return `${method} · ${payout.paymentReferenceNumber}`;
  }
  if (payout.status === "FAILED" && payout.failureReason) {
    return payout.failureReason;
  }
  return "—";
}

export function usePayoutsTablePresentation(payouts?: {
  items?: PayoutEntry[];
}) {
  const items = useMemo(() => payouts?.items ?? [], [payouts]);
  const isEmpty = items.length === 0;

  const rows = useMemo(() => items.map(presentPayout), [items]);

  return { isEmpty, rows };
}
