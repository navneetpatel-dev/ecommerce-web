"use client";

import { useState, type ChangeEvent } from "react";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminBulkApi } from "../../api/controls/adminControls.api";
import type {
  AdminEntityKind,
  BulkChange,
  BulkResult,
} from "../../types/controls/adminControls.types";

const copy = adminCustomerControlsLabels.bulk;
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

  const run = async (change: BulkChange) => {
    const results: BulkResult[] = await adminBulkApi.run(kind, ids, change);
    const failed = results.filter((row) => !row.ok);
    if (failed.length === 0)
      notifySuccess(formatLabel(copy.allDone, { count: results.length }));
    else
      notifyError(
        `${formatLabel(copy.result, { ok: results.length - failed.length, failed: failed.length })} ${failed[0]?.error ?? ""}`.trim(),
      );
    deselectAll();
    onDone();
  };

  const statusChange = (reason?: string): BulkChange => {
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
    tag,
    subject,
    message,
    status,
    until,
    tooMany: ids.length > BULK_MAX,
    tagReady: normalizeTag(tag).length > 0,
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
    addTag: () => run({ action: "TAG_ADD", tag: normalizeTag(tag) }),
    removeTag: () => run({ action: "TAG_REMOVE", tag: normalizeTag(tag) }),
    sendMessage: () =>
      run({
        action: "MESSAGE",
        subject: subject.trim(),
        message: message.trim(),
        channels: ["EMAIL", "IN_APP"],
      }),
    changeStatusRun: (reason?: string) => run(statusChange(reason)),
  };
}
