"use client";

import { useShippingRates } from "../../api/checkout/checkout.queries";
import { SHIPPING_METHOD } from "@/shared/constants/statuses";
import type { ShippingRate, VendorBreakdown } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInr } from "@/shared/utils/formatting/orderFormat";

export type QuotedShippingCharge = Pick<
  VendorBreakdown,
  "shippingCost" | "shippingDisplayKey"
>;
export type ShippingOption = ShippingRate & { costLabel: string };

function priceLabel(
  cost: number,
  displayKey: ShippingRate["shippingDisplayKey"],
) {
  return displayKey === "FREE" ? "Free" : formatInr(cost);
}

export function useShippingCard(
  pincode: string,
  vendorId: string,
  selected?: string,
  quotedCharge?: QuotedShippingCharge,
) {
  const {
    data: rates = [],
    isLoading,
    isError,
    error,
  } = useShippingRates(pincode, vendorId);

  const options: ShippingOption[] = rates
    .filter(
      (rate) =>
        rate.method === SHIPPING_METHOD.STANDARD ||
        rate.method === SHIPPING_METHOD.EXPRESS,
    )
    .map((rate) => {
      if (rate.method !== selected) {
        const amount = priceLabel(rate.cost, rate.shippingDisplayKey);
        return {
          ...rate,
          costLabel: formatLabel(LABELS.estimatedShippingRate, { amount }),
        };
      }
      const costLabel = quotedCharge
        ? priceLabel(quotedCharge.shippingCost, quotedCharge.shippingDisplayKey)
        : LABELS.shippingPricePending;
      return { ...rate, costLabel };
    });

  return { options, isLoading, isError, error };
}
