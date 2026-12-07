"use client";

import { useState, type ChangeEvent } from "react";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { useSendAdminMessage } from "../../api/controls/adminControls.queries";
import type { AdminEntityKind } from "../../types/controls/adminControls.types";

const copy = adminControlsLabels.security;
export const MESSAGE_LIMITS = {
  subjectMin: 3,
  subjectMax: 120,
  bodyMin: 10,
  bodyMax: 2000,
} as const;

/** The subject and text of a message to a user or a store owner, and sending it. */
export function useAdminMessageAction(kind: AdminEntityKind, id: string) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const send = useSendAdminMessage(kind, id);

  const ready =
    subject.trim().length >= MESSAGE_LIMITS.subjectMin &&
    message.trim().length >= MESSAGE_LIMITS.bodyMin;

  return {
    subject,
    message,
    ready,
    reset: () => {
      setSubject("");
      setMessage("");
    },
    changeSubject: (event: ChangeEvent<HTMLInputElement>) =>
      setSubject(event.target.value),
    changeMessage: (event: ChangeEvent<HTMLTextAreaElement>) =>
      setMessage(event.target.value),
    submit: async () => {
      const result = await send.mutateAsync({
        subject: subject.trim(),
        message: message.trim(),
        channels: ["EMAIL", "IN_APP"],
      });
      if (result.queued) notifySuccess(copy.messageSent);
      else notifyError(copy.messageNotSent);
    },
  };
}
