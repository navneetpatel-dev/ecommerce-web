"use client";

import { useState, type ChangeEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { customerCartApi } from "../../api/controls/customerControls.api";
import { customerControlKeys } from "../../api/controls/customerControls.queries";
import type { CartLine } from "../../types/controls/customerControls.types";

const copy = adminCustomerControlsLabels.cart;

/** Changing or removing one line of the customer's cart, each with the reason the admin writes. */
export function useCartLineActions(userId: string, line: CartLine) {
  const qc = useQueryClient();
  const [quantity, setQuantity] = useState(String(line.quantity));
  const value = Math.floor(Number(quantity));
  const valid =
    Number.isFinite(value) &&
    value >= 1 &&
    value <= line.maxQuantity &&
    value !== line.quantity;
  const refresh = () => {
    void qc.invalidateQueries({ queryKey: customerControlKeys.cart(userId) });
    void qc.invalidateQueries({
      queryKey: ["admin", "assisted-order-quote", userId],
    });
    void qc.invalidateQueries({
      queryKey: ["admin", "activity", "user", userId],
    });
  };
  return {
    quantity,
    valid,
    changeQuantity: (event: ChangeEvent<HTMLInputElement>) =>
      setQuantity(event.target.value),
    reset: () => setQuantity(String(line.quantity)),
    save: async (reason = "") => {
      await customerCartApi.setQuantity(userId, line.id, {
        quantity: value,
        reason,
      });
      notifySuccess(copy.updated);
      refresh();
    },
    remove: async (reason = "") => {
      await customerCartApi.remove(userId, line.id, reason);
      notifySuccess(copy.updated);
      refresh();
    },
  };
}
