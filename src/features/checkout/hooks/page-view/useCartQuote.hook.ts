"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { groupItemsByVendor } from "@/features/cart";
import { useDeliveryLocation } from "@/shared/hooks/delivery/useDeliveryLocation.hook";
import { SHIPPING_METHOD } from "@/shared/constants/statuses";
import type { Cart } from "@/shared/api/types";
import { checkoutApi } from "../../api/checkout/checkout.api";
import {
  checkoutKeys,
  useAddresses,
} from "../../api/checkout/checkout.queries";
import { resolveCheckoutCouponCodes } from "../../utils/checkout/checkoutCouponCodes.utils";

/**
 * The quote checkout will open with, so the cart shows the same cashback, tax type and
 * total: the saved address in the checked delivery area (else the default one), standard
 * shipping. No quote without such an address; the cart then shows its own estimate.
 */
export function useCartQuote(cart: Cart | undefined | null) {
  const { data: addresses } = useAddresses();
  const { pincode } = useDeliveryLocation();
  const inArea = pincode
    ? addresses?.filter((address) => address.pincode.trim() === pincode)
    : addresses;
  const address = inArea?.find((entry) => entry.isDefault) ?? inArea?.[0];

  const items = cart?.items ?? [];
  const input = {
    addressId: address?.id ?? "",
    shippingMethodByVendor: Object.fromEntries(
      Object.keys(groupItemsByVendor(items)).map((vendorId) => [
        vendorId,
        SHIPPING_METHOD.STANDARD,
      ]),
    ),
    couponCodes: resolveCheckoutCouponCodes(cart ?? undefined),
    walletAmountToUse: 0,
    giftWrap: false,
  };
  const enabled =
    Boolean(address) &&
    items.length > 0 &&
    items.every((item) => item.isAvailable !== false);
  // A quantity or price change must price again, though the request body is the same.
  const basket = items
    .map((item) => `${item.id}:${item.quantity}:${item.lineSubtotal}`)
    .join(",");

  const { data, isError } = useQuery({
    queryKey: [...checkoutKeys.quote(input), basket],
    queryFn: () => checkoutApi.getCheckoutQuote(input),
    enabled,
    retry: false,
    placeholderData: keepPreviousData,
  });

  return enabled && !isError ? data : undefined;
}
