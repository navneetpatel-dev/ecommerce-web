"use client";

import { useState, type ChangeEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { customerCartApi } from "../../api/controls/customerControls.api";
import {
  customerControlKeys,
  useCustomerAddresses,
} from "../../api/controls/customerControls.queries";

const copy = adminCustomerControlsLabels.cart;

/** Placing an order for the customer from their cart: where to, how it is paid, and an optional promo code. */
export function useAssistedOrder(userId: string) {
  const qc = useQueryClient();
  const addresses = useCustomerAddresses(userId);
  const usable = (addresses.data ?? []).filter(
    (address) => !address.blacklistedAt,
  );
  const [opened, setOpened] = useState(false);
  const [addressId, setAddressId] = useState("");
  const [payWith, setPayWith] = useState<"COD" | "WALLET">("COD");
  const [coupon, setCoupon] = useState("");
  const chosen = addressId || usable[0]?.id || "";
  const debouncedCoupon = useDebouncedValue(coupon.trim(), 300);

  const quoteQuery = useQuery({
    queryKey: [
      "admin",
      "assisted-order-quote",
      userId,
      chosen,
      payWith,
      debouncedCoupon,
    ],
    queryFn: () =>
      customerCartApi.quote(userId, {
        shippingAddressId: chosen,
        payWith,
        ...(debouncedCoupon ? { couponCode: debouncedCoupon } : {}),
      }),
    enabled: opened && Boolean(chosen),
    staleTime: 0,
    gcTime: 0,
    retry: false,
  });

  const quote = quoteQuery.data;
  const walletShort =
    payWith === "WALLET" &&
    quote != null &&
    quote.walletBalance < quote.grandTotal;
  const codBlocked = payWith === "COD" && quote != null && !quote.codAvailable;

  let issueTitle: string | null = null;
  let issueItems: string[] = [];
  if (walletShort && quote) {
    issueTitle = "Insufficient wallet balance";
    issueItems = [
      `Wallet balance is ${formatInr(quote.walletBalance)}, but the order total is ${formatInr(quote.grandTotal)}. Choose Cash on Delivery, or add funds first.`,
    ];
  } else if (codBlocked && quote) {
    const count = quote.codBlockers?.length ?? 0;
    issueTitle =
      count > 1
        ? `Cash on Delivery unavailable (${count} issues)`
        : "Cash on Delivery unavailable";
    issueItems = quote.codReasons?.length
      ? quote.codReasons
      : [
          quote.codUnavailableReason ??
            "Cash on Delivery is not available for this order.",
        ];
  }

  return {
    options: usable.map((address) => ({
      value: address.id,
      label: `${address.line1}, ${address.city} ${address.pincode}`,
    })),
    addressId: chosen,
    payWith,
    coupon,
    quote,
    quoteLoading: quoteQuery.isFetching,
    walletShort,
    codBlocked,
    codBlockers: quote?.codBlockers ?? [],
    issueTitle,
    issueItems,
    ready: Boolean(chosen),
    changeAddress: setAddressId,
    changePayWith: (next: string) => setPayWith(next as "COD" | "WALLET"),
    changeCoupon: (event: ChangeEvent<HTMLInputElement>) =>
      setCoupon(event.target.value),
    reset: () => {
      setOpened(true);
      setAddressId("");
      setPayWith("COD");
      setCoupon("");
      void qc.invalidateQueries({
        queryKey: ["admin", "assisted-order-quote", userId],
      });
    },
    submit: async (reason = "") => {
      await customerCartApi.placeOrder(userId, {
        shippingAddressId: chosen,
        payWith,
        ...(coupon.trim() ? { couponCode: coupon.trim() } : {}),
        reason,
      });
      notifySuccess(copy.placed);
      void qc.invalidateQueries({ queryKey: customerControlKeys.cart(userId) });
      void qc.invalidateQueries({
        queryKey: ["admin", "activity", "user", userId],
      });
      void qc.invalidateQueries({
        queryKey: ["admin", "customer-orders", userId],
      });
    },
  };
}
