"use client";

import { useState, type ChangeEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { customerViewsApi } from "../../api/controls/customerControls.api";
import { customerControlKeys } from "../../api/controls/customerControls.queries";
import type { AdjustmentReasonCode } from "../../types/controls/customerControls.types";

const copy = adminCustomerControlsLabels.wallet;

/** The adjust-balance dialog: which balance, credit or debit, how much and why. The dialog's own reason is the note. */
export function useAdjustBalance(userId: string) {
  const qc = useQueryClient();
  const [kind, setKind] = useState<"WALLET" | "CASHBACK">("WALLET");
  const [direction, setDirection] = useState<"CREDIT" | "DEBIT">("CREDIT");
  const [amount, setAmount] = useState("");
  const [reasonCode, setReasonCode] =
    useState<AdjustmentReasonCode>("GOODWILL");
  const value = Number(amount);
  const ready = Number.isFinite(value) && value > 0;

  return {
    kind,
    direction,
    amount,
    reasonCode,
    ready,
    changeKind: (next: string) => setKind(next as "WALLET" | "CASHBACK"),
    changeDirection: (next: string) => setDirection(next as "CREDIT" | "DEBIT"),
    changeReasonCode: (next: string) =>
      setReasonCode(next as AdjustmentReasonCode),
    changeAmount: (event: ChangeEvent<HTMLInputElement>) =>
      setAmount(event.target.value),
    reset: () => {
      setKind("WALLET");
      setDirection("CREDIT");
      setAmount("");
      setReasonCode("GOODWILL");
    },
    submit: async (note = "") => {
      await customerViewsApi.adjustBalance(userId, {
        kind,
        direction,
        amount: value,
        reasonCode,
        note,
      });
      notifySuccess(copy.adjusted);
      void qc.invalidateQueries({ queryKey: ["admin", "cust-wallet", userId] });
      void qc.invalidateQueries({
        queryKey: ["admin", "activity", "user", userId],
      });
      void qc.invalidateQueries({
        queryKey: customerControlKeys.wallet(userId, 1),
      });
    },
  };
}
