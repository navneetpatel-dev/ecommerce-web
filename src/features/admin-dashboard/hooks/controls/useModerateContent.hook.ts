"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { customerModerationApi } from "../../api/controls/customerControls.api";
import { customerControlKeys } from "../../api/controls/customerControls.queries";
import type { ModerateContentPayload } from "../../types/controls/customerControls.types";

const copy = adminCustomerControlsLabels.moderation;

/** One-click moderation of everything a customer posted: hide it, send it back for approval, or delete it. */
export function useModerateContent(userId: string) {
  const qc = useQueryClient();
  const [action, setAction] =
    useState<ModerateContentPayload["action"]>("HIDE");
  const [scope, setScope] = useState<ModerateContentPayload["scope"]>("ALL");
  return {
    action,
    scope,
    changeAction: (next: string) =>
      setAction(next as ModerateContentPayload["action"]),
    changeScope: (next: string) =>
      setScope(next as ModerateContentPayload["scope"]),
    reset: () => {
      setAction("HIDE");
      setScope("ALL");
    },
    submit: async (reason = "") => {
      const done = await customerModerationApi.moderate(userId, {
        action,
        scope,
        reason,
      });
      notifySuccess(
        formatLabel(copy.done, {
          reviews: done.reviews,
          questions: done.questions,
          answers: done.answers,
        }),
      );
      void qc.invalidateQueries({
        queryKey: customerControlKeys.counts(userId),
      });
      void qc.invalidateQueries({
        queryKey: ["admin", "cust-content-items", userId],
      });
      void qc.invalidateQueries({
        queryKey: ["admin", "activity", "user", userId],
      });
    },
  };
}
