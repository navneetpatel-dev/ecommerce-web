"use client";

import { useState } from "react";
import {
  giftCardExpiryDateError,
  giftCardExtensionRange,
} from "@/features/giftCards";

export function useExtendGiftCardExpiryDialog(
  currentExpiry: string,
  onExtend: (date: string, reason: string) => Promise<void>,
) {
  const [date, setDate] = useState("");
  const { min, max } = giftCardExtensionRange(currentExpiry);
  const error = giftCardExpiryDateError(date, currentExpiry);

  const reset = () => setDate("");
  const confirm = (reason?: string) => {
    const dateError = giftCardExpiryDateError(date, currentExpiry);
    if (dateError) throw new Error(dateError);
    return onExtend(date, reason ?? "");
  };

  return { date, setDate, min, max, error, reset, confirm };
}
