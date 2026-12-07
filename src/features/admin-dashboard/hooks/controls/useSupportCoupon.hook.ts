"use client";

import { useState, type ChangeEvent } from "react";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { customerCartApi } from "../../api/controls/customerControls.api";

const copy = adminCustomerControlsLabels.cart;

/** A one-time promo code only this customer can use: its type, value, cap and how long it lasts. */
export function useSupportCoupon(userId: string) {
  const [type, setType] = useState<"PERCENTAGE" | "FIXED">("PERCENTAGE");
  const [value, setValue] = useState("");
  const [max, setMax] = useState("");
  const [days, setDays] = useState("7");
  const number = Number(value);
  const ready =
    Number.isFinite(number) &&
    number > 0 &&
    (type !== "PERCENTAGE" || number <= 100);
  const text =
    (set: (next: string) => void) => (event: ChangeEvent<HTMLInputElement>) =>
      set(event.target.value);

  return {
    type,
    value,
    max,
    days,
    ready,
    changeType: (next: string) => setType(next as "PERCENTAGE" | "FIXED"),
    changeValue: text(setValue),
    changeMax: text(setMax),
    changeDays: text(setDays),
    reset: () => {
      setType("PERCENTAGE");
      setValue("");
      setMax("");
      setDays("7");
    },
    submit: async (reason = "") => {
      const made = await customerCartApi.supportCoupon(userId, {
        type,
        value: number,
        ...(max.trim() ? { maxDiscount: Number(max) } : {}),
        validDays: Number(days) || 7,
        reason,
      });
      notifySuccess(formatLabel(copy.couponMade, { code: made.code }));
    },
  };
}
