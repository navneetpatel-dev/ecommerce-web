"use client";

import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { offerUndo } from "../../utils/controls/offerUndo";
import { useState } from "react";
import { adminAccountApi } from "../../api/controls/adminControls.api";

const copy = adminControlsLabels.undo;

/** Blocking one account: the reason is the dialog's, the optional end date is kept here. */
export function useBlockUserAction(userId: string, onDone: () => void) {
  const [until, setUntil] = useState("");
  const reset = () => setUntil("");
  const block = async (reason?: string) => {
    await adminAccountApi.blockUser(
      userId,
      reason ?? "",
      until ? new Date(until).toISOString() : undefined,
    );
    offerUndo(copy.blocked, () => adminAccountApi.unblockUser(userId), onDone);
    onDone();
  };
  return { until, setUntil, reset, block };
}
