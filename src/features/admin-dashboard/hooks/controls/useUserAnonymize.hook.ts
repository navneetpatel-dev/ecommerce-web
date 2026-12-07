"use client";

import { useState, type ChangeEvent } from "react";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminAccountApi } from "../../api/controls/adminControls.api";

const copy = adminControlsLabels.account;

/** Anonymizing needs the customer's email typed back exactly; the server checks it again. */
export function useUserAnonymize(
  userId: string,
  email: string,
  onChanged: () => void,
) {
  const [typed, setTyped] = useState("");
  const matches = typed.trim().toLowerCase() === email.toLowerCase();
  return {
    typed,
    changeTyped: (event: ChangeEvent<HTMLInputElement>) =>
      setTyped(event.target.value),
    reset: () => setTyped(""),
    hint: matches ? undefined : formatLabel(copy.confirmHint, { email }),
    confirm: async (reason?: string) => {
      await adminAccountApi.anonymizeUser(
        userId,
        typed.trim().toLowerCase(),
        reason ?? "",
      );
      notifySuccess(copy.anonymized);
      onChanged();
    },
  };
}
