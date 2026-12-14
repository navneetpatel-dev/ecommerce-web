"use client";

import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInr } from "@/shared/utils/formatting/orderFormat";

interface CashbackCouponNoticeProps {
  payNow: number;
  cashbackAmount: number;
  cashOnDelivery?: boolean;
  code?: string | null;
  /** Platform cashback offer the amount includes. */
  offerName?: string | null;
  className?: string;
}

export function CashbackCouponNotice({
  payNow,
  cashbackAmount,
  cashOnDelivery = false,
  code,
  offerName,
  className,
}: CashbackCouponNoticeProps) {
  if (cashbackAmount <= 0) return null;

  const message =
    payNow === 0
      ? LABELS.cashbackAfterDeliveryMessage
      : cashOnDelivery
        ? LABELS.cashbackPayOnDeliveryMessage
        : LABELS.cashbackPayNowMessage;
  return (
    <p className={className ?? "text-body-sm text-brand"}>
      {code ? `${formatLabel(LABELS.couponCashbackApplied, { code })} · ` : ""}
      {offerName
        ? `${formatLabel(LABELS.cashbackOfferIncluded, { offer: offerName })} · `
        : ""}
      {formatLabel(message, {
        payNow: formatInr(payNow),
        cashback: formatInr(cashbackAmount),
      })}
    </p>
  );
}
