"use client";

import { useState, type ChangeEvent } from "react";
import type {
  AdminEntityKind,
  BulkChange,
} from "../../types/controls/adminControls.types";
import { useBulkActionRun } from "./useBulkActionRun.hook";

/** One request changes at most this many accounts; the API enforces the same ceiling. */
export const BULK_MAX = 100;

const normalizeTag = (value: string) =>
  value.trim().toLowerCase().replace(/\s+/g, "-");

/** What the bulk bar collects (a tag, a message, a new status) and how it runs a change over the selected rows. */
export function useBulkActions(
  kind: AdminEntityKind,
  ids: string[],
  deselectAll: () => void,
  onDone: () => void,
) {
  const [tag, setTag] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(
    kind === "user" ? "BLOCKED" : "SUSPENDED",
  );
  const [until, setUntil] = useState("");
  const text =
    (set: (next: string) => void) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      set(event.target.value);

  const execution = useBulkActionRun(kind, ids, deselectAll, onDone);

  const statusChange = (
    reason?: string,
  ): Extract<BulkChange, { action: "STATUS" }> => {
    const date = until ? new Date(until).toISOString() : undefined;
    if (kind === "user")
      return {
        action: "STATUS",
        status,
        ...(reason ? { reason } : {}),
        ...(date && status === "BLOCKED" ? { blockedUntil: date } : {}),
      };
    return {
      action: "STATUS",
      status,
      ...(reason ? { reason } : {}),
      ...(date && status === "SUSPENDED" ? { suspendedUntil: date } : {}),
    };
  };

  return {
    ...execution,
    tag,
    subject,
    message,
    status,
    until,
    tooMany: ids.length > BULK_MAX,
    tagReady: /^[a-z0-9][a-z0-9-]{0,29}$/.test(normalizeTag(tag)),
    messageReady: subject.trim().length >= 3 && message.trim().length >= 10,
    needsReason:
      kind === "user" ? status === "BLOCKED" : status === "SUSPENDED",
    changeTag: text(setTag),
    changeSubject: text(setSubject),
    changeMessage: text(setMessage),
    changeStatus: setStatus,
    changeUntil: setUntil,
    reset: () => {
      setTag("");
      setSubject("");
      setMessage("");
      setUntil("");
      setStatus(kind === "user" ? "BLOCKED" : "SUSPENDED");
    },
    addTag: () => execution.run({ action: "TAG_ADD", tag: normalizeTag(tag) }),
    removeTag: () =>
      execution.run({ action: "TAG_REMOVE", tag: normalizeTag(tag) }),
    sendMessage: () =>
      execution.run({
        action: "MESSAGE",
        subject: subject.trim(),
        message: message.trim(),
        channels: ["EMAIL", "IN_APP"],
      }),
    changeStatusRun: (reason?: string) => execution.run(statusChange(reason)),
  };
}
