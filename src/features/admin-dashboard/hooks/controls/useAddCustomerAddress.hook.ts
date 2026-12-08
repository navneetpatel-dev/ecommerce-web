"use client";

import { useState, type ChangeEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { customerAddressApi } from "../../api/controls/customerControls.api";
import { customerControlKeys } from "../../api/controls/customerControls.queries";
import type { AddressFormField } from "../../components/controls/CustomerAddressFields.component";

const copy = adminCustomerControlsLabels.addresses;

const EMPTY_VALUES: Record<AddressFormField, string> = {
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
  recipientName: "",
  recipientPhone: "",
};

/** State and validation for creating a new delivery address for a customer. */
export function useAddCustomerAddress(userId: string) {
  const qc = useQueryClient();
  const [values, setValues] =
    useState<Record<AddressFormField, string>>(EMPTY_VALUES);
  const [touched, setTouched] = useState<
    Partial<Record<AddressFormField, boolean>>
  >({});

  const line1 = values.line1.trim();
  const city = values.city.trim();
  const state = values.state.trim();
  const pincode = values.pincode.trim();

  const line1Msg = !line1 ? "Address line 1 is required." : undefined;
  const cityMsg = !city ? "City is required." : undefined;
  const stateMsg = !state ? "State is required." : undefined;
  const pincodeMsg = !/^\d{6}$/.test(pincode)
    ? "Pincode must be 6 digits."
    : undefined;

  const errors: Partial<Record<AddressFormField, string>> = {
    line1: touched.line1 ? line1Msg : undefined,
    city: touched.city ? cityMsg : undefined,
    state: touched.state ? stateMsg : undefined,
    pincode: touched.pincode || pincode !== "" ? pincodeMsg : undefined,
  };

  const ready = !line1Msg && !cityMsg && !stateMsg && !pincodeMsg;
  const disabledHint = line1Msg ?? cityMsg ?? stateMsg ?? pincodeMsg;

  return {
    values,
    errors,
    ready,
    disabledHint,
    change:
      (key: AddressFormField) => (event: ChangeEvent<HTMLInputElement>) => {
        setTouched((prev) => ({ ...prev, [key]: true }));
        setValues((prev) => ({ ...prev, [key]: event.target.value }));
      },
    reset: () => {
      setValues(EMPTY_VALUES);
      setTouched({});
    },
    submit: async (reason = "") => {
      await customerAddressApi.create(userId, {
        line1,
        line2: values.line2.trim() || null,
        city,
        state,
        pincode,
        recipientName: values.recipientName.trim() || null,
        recipientPhone: values.recipientPhone.trim() || null,
        reason,
      });
      notifySuccess(copy.added);
      void qc.invalidateQueries({
        queryKey: customerControlKeys.addresses(userId),
      });
      void qc.invalidateQueries({
        queryKey: ["admin", "activity", "user", userId],
      });
    },
  };
}
