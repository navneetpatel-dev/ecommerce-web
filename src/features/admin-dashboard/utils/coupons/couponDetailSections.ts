import type { Coupon } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import {
  couponRestrictionLabel,
  couponScopeLabel,
  couponTypeLabel,
  couponValueLabel,
} from "./couponSummary";

export function couponDetailSections(coupon: Coupon) {
  return {
    discount: [
      { label: LABELS.couponType, value: couponTypeLabel(coupon) },
      { label: LABELS.couponValue, value: couponValueLabel(coupon) },
      ...(coupon.rejectionNote
        ? [{ label: LABELS.rejectionReason, value: coupon.rejectionNote }]
        : []),
    ],
    eligibility: [
      { label: LABELS.applicableScope, value: couponScopeLabel(coupon) },
      { label: LABELS.userRestriction, value: couponRestrictionLabel(coupon) },
      { label: LABELS.maxDiscountCap, value: formatInr(coupon.maxDiscountCap) },
      { label: LABELS.minOrderValue, value: formatInr(coupon.minOrderValue) },
      { label: LABELS.minQuantity, value: coupon.minQuantity ?? "—" },
      {
        label: LABELS.stackable,
        value: coupon.stackable ? LABELS.yes : LABELS.no,
      },
    ],
    validity: [
      { label: LABELS.startDate, value: formatDateTime(coupon.startDate) },
      { label: LABELS.endDate, value: formatDateTime(coupon.endDate) },
      {
        label: LABELS.usageLimitTotal,
        value: coupon.usageLimitTotal ?? LABELS.usageUnlimited,
      },
      {
        label: LABELS.usageLimitPerUser,
        value: coupon.usageLimitPerUser ?? LABELS.usageUnlimited,
      },
      {
        label: LABELS.showInOffers,
        value: coupon.showInOffers === false ? LABELS.no : LABELS.yes,
      },
    ],
  };
}
