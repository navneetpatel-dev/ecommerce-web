"use client";

import { useState, type ChangeEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { customerAddressApi } from "../../api/controls/customerControls.api";
import { customerControlKeys } from "../../api/controls/customerControls.queries";
import type { AdminAddress } from "../../types/controls/customerControls.types";
import {
  recipientPhoneError,
  recipientPhonePayload,
} from "../../utils/controls/addressPhone";

const copy = adminCustomerControlsLabels.addresses;
type Field =
  | "line1"
  | "line2"
  | "city"
  | "state"
  | "pincode"
  | "recipientName"
  | "recipientPhone";
const FIELDS: Field[] = [
  "line1",
  "line2",
  "city",
  "state",
  "pincode",
  "recipientName",
  "recipientPhone",
];
const start = (address: AdminAddress) =>
  Object.fromEntries(FIELDS.map((key) => [key, address[key] ?? ""])) as Record<
    Field,
    string
  >;

/** Correct, verify or blacklist one saved address. Only what was changed is sent. */
export function useAddressActions(userId: string, address: AdminAddress) {
  const qc = useQueryClient();
  const [values, setValues] = useState(() => start(address));
  const refresh = () => {
    void qc.invalidateQueries({
      queryKey: customerControlKeys.addresses(userId),
    });
    void qc.invalidateQueries({
      queryKey: ["admin", "activity", "user", userId],
    });
  };
  const changes = Object.fromEntries(
    FIELDS.filter(
      (key) => values[key].trim() !== String(address[key] ?? ""),
    ).map((key) => [
      key,
      key === "recipientPhone"
        ? recipientPhonePayload(values[key])
        : values[key].trim() || null,
    ]),
  );
  const phoneError = recipientPhoneError(values.recipientPhone);
  const changed = Object.keys(changes).length > 0;
  const field = (key: Field) => (event: ChangeEvent<HTMLInputElement>) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  return {
    values,
    errors: { recipientPhone: phoneError },
    /** Why Save is off: nothing changed yet, or the phone is not a phone. */
    disabledHint:
      phoneError ??
      (changed ? undefined : adminCustomerControlsLabels.account.editNothing),
    change: field,
    reset: () => setValues(start(address)),
    save: async (reason = "") => {
      await customerAddressApi.edit(userId, address.id, { ...changes, reason });
      notifySuccess(copy.saved);
      refresh();
    },
    verify: async () => {
      await customerAddressApi.verify(userId, address.id);
      notifySuccess(copy.verified_done);
      refresh();
    },
    blacklist: async (reason = "") => {
      await customerAddressApi.blacklist(userId, address.id, reason);
      refresh();
    },
    unblacklist: async () => {
      await customerAddressApi.unblacklist(userId, address.id);
      refresh();
    },
  };
}
