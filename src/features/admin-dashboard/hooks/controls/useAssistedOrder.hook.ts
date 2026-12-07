"use client";

import { useState, type ChangeEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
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
  const [addressId, setAddressId] = useState("");
  const [payWith, setPayWith] = useState<"COD" | "WALLET">("COD");
  const [coupon, setCoupon] = useState("");
  const chosen = addressId || usable[0]?.id || "";

  return {
    options: usable.map((address) => ({
      value: address.id,
      label: `${address.line1}, ${address.city} ${address.pincode}`,
    })),
    addressId: chosen,
    payWith,
    coupon,
    ready: Boolean(chosen),
    changeAddress: setAddressId,
    changePayWith: (next: string) => setPayWith(next as "COD" | "WALLET"),
    changeCoupon: (event: ChangeEvent<HTMLInputElement>) =>
      setCoupon(event.target.value),
    reset: () => {
      setAddressId("");
      setPayWith("COD");
      setCoupon("");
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
