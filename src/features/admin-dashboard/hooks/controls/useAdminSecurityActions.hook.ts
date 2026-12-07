"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminSessionsApi } from "../../api/controls/adminControls.api";
import { invalidateAdminSecurity } from "../../api/controls/adminControls.queries";
import type {
  AdminEntityKind,
  ForcePasswordResetMode,
} from "../../types/controls/adminControls.types";

const copy = adminControlsLabels.security;

/** Sign a customer or a store out everywhere, or force a new password; each says what it did. */
export function useAdminSecurityActions(kind: AdminEntityKind, id: string) {
  const qc = useQueryClient();
  const [mode, setMode] = useState<ForcePasswordResetMode>("REQUIRE_CHANGE");
  const resetMode = () => setMode("REQUIRE_CHANGE");
  const signOutEverywhere = async (reason = "") => {
    const result = await adminSessionsApi.forceLogout(kind, id, reason);
    const count = result.sessionsEnded ?? result.usersLoggedOut ?? 0;
    notifySuccess(formatLabel(copy.signOutDone, { count }));
    invalidateAdminSecurity(qc, kind, id);
  };
  const forcePasswordReset = async (reason = "") => {
    await adminSessionsApi.forcePasswordReset(kind, id, mode, reason);
    notifySuccess(copy.resetDone);
    invalidateAdminSecurity(qc, kind, id);
  };
  return {
    mode,
    setMode,
    resetMode,
    signOutEverywhere,
    forcePasswordReset,
  };
}
