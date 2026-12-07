"use client";

import { useState, type ChangeEvent } from "react";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import type { CurrentUser } from "@/shared/api/types";
import { adminAccountApi } from "../../api/controls/adminControls.api";

const copy = adminControlsLabels.account;
const field =
  (set: (value: string) => void) => (event: ChangeEvent<HTMLInputElement>) =>
    set(event.target.value);

/** The edit-details dialog: only what the admin changed is sent. */
export function useUserEditDetails(user: CurrentUser, onChanged: () => void) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone ?? "");
  const [email, setEmail] = useState(user.email);

  const changes = {
    ...(name.trim() !== user.name ? { name: name.trim() } : {}),
    ...(phone.trim() !== (user.phone ?? "")
      ? { phone: phone.trim() || null }
      : {}),
    ...(email.trim().toLowerCase() !== user.email.toLowerCase()
      ? { email: email.trim().toLowerCase() }
      : {}),
  };

  return {
    name,
    phone,
    email,
    changeName: field(setName),
    changePhone: field(setPhone),
    changeEmail: field(setEmail),
    changed: Object.keys(changes).length > 0,
    reset: () => {
      setName(user.name);
      setPhone(user.phone ?? "");
      setEmail(user.email);
    },
    save: async (reason?: string) => {
      const result = await adminAccountApi.editUserProfile(user.id, {
        ...changes,
        reason: reason ?? "",
      });
      notifySuccess(result.emailChanged ? copy.savedEmail : copy.saved);
      onChanged();
    },
  };
}
