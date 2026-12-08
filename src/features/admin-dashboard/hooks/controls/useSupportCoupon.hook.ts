"use client";

import { useState, type ChangeEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { customerCartApi } from "../../api/controls/customerControls.api";

const copy = adminCustomerControlsLabels.cart;
const MAX_AMOUNT = 100_000;

/** A one-time promo code only this customer can use: its type, value, cap and how long it lasts. */
export function useSupportCoupon(userId: string) {
  const qc = useQueryClient();
  const [type, setType] = useState<"PERCENTAGE" | "FIXED">("PERCENTAGE");
  const [value, setValue] = useState("");
  const [max, setMax] = useState("");
  const [days, setDays] = useState("7");
  const [valueTouched, setValueTouched] = useState(false);

  const trimmedValue = value.trim();
  const valueNum = Number(trimmedValue);
  let valueValidationError: string | undefined;
  if (!trimmedValue) {
    valueValidationError = "Enter a discount value greater than 0.";
  } else if (!Number.isFinite(valueNum) || valueNum <= 0) {
    valueValidationError = "Discount value must be greater than 0.";
  } else if (type === "PERCENTAGE" && valueNum > 100) {
    valueValidationError = "Percentage discount cannot exceed 100%.";
  } else if (valueNum > MAX_AMOUNT) {
    valueValidationError = `Discount value cannot exceed ${formatInr(MAX_AMOUNT)}.`;
  }
  const valueError =
    trimmedValue !== "" || valueTouched ? valueValidationError : undefined;

  const trimmedMax = max.trim();
  const maxNum = Number(trimmedMax);
  let maxError: string | undefined;
  if (trimmedMax !== "") {
    if (!Number.isFinite(maxNum) || maxNum <= 0) {
      maxError = "Max discount cap must be greater than 0.";
    } else if (maxNum > MAX_AMOUNT) {
      maxError = `Max discount cap cannot exceed ${formatInr(MAX_AMOUNT)}.`;
    } else if (type === "FIXED" && !valueValidationError && maxNum < valueNum) {
      maxError = "Max discount cap cannot be less than the fixed value.";
    }
  }

  const trimmedDays = days.trim();
  const daysNum = Number(trimmedDays);
  let daysError: string | undefined;
  if (
    !trimmedDays ||
    !Number.isInteger(daysNum) ||
    daysNum < 1 ||
    daysNum > 30
  ) {
    daysError = "Valid days must be a whole number from 1 to 30.";
  }

  const ready = !valueValidationError && !maxError && !daysError;
  const disabledHint = valueValidationError ?? maxError ?? daysError;

  return {
    type,
    value,
    max,
    days,
    valueError,
    maxError,
    daysError,
    ready,
    disabledHint,
    changeType: (next: string) => setType(next as "PERCENTAGE" | "FIXED"),
    changeValue: (event: ChangeEvent<HTMLInputElement>) => {
      setValueTouched(true);
      setValue(event.target.value);
    },
    changeMax: (event: ChangeEvent<HTMLInputElement>) =>
      setMax(event.target.value),
    changeDays: (event: ChangeEvent<HTMLInputElement>) =>
      setDays(event.target.value),
    reset: () => {
      setType("PERCENTAGE");
      setValue("");
      setMax("");
      setDays("7");
      setValueTouched(false);
    },
    submit: async (reason = "") => {
      const made = await customerCartApi.supportCoupon(userId, {
        type,
        value: valueNum,
        ...(trimmedMax ? { maxDiscount: maxNum } : {}),
        validDays: daysNum,
        reason,
      });
      notifySuccess(formatLabel(copy.couponMade, { code: made.code }));
      void qc.invalidateQueries({
        queryKey: ["admin", "activity", "user", userId],
      });
    },
  };
}
