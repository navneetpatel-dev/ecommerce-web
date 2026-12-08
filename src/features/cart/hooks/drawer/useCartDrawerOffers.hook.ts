"use client";

import { useCartCashbackOffers } from "@/features/cashback";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useCartCouponSection } from "../coupons/useCartCouponSection.hook";
import { useCartSummaryOffers } from "../offers/useCartSummaryOffers.hook";

export function useCartDrawerOffers() {
  const { couponProps, categoryIds } = useCartSummaryOffers();
  const { offersLabel } = useCartCouponSection(couponProps);
  const cashbackOffers = useCartCashbackOffers(categoryIds);

  return {
    couponProps,
    offersLabel,
    cashbackOffers,
    cashbackLabel: formatLabel(LABELS.cashbackCartOffersCount, {
      count: cashbackOffers.length,
    }),
  };
}
