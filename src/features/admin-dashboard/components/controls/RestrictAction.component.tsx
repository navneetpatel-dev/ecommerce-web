"use client";

import { ShieldAlert, ShieldCheck } from "lucide-react";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { useRestrictAction } from "../../hooks/controls/useRestrictAction.hook";
import type { AdminEntityKind } from "../../types/controls/adminControls.types";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";

const copy = adminCustomerControlsLabels.restrict;

interface RestrictActionProps {
  kind: AdminEntityKind;
  id: string;
  name: string;
  restricted: boolean;
  onDone: () => void;
}

/** Restrict mode: they can sign in and look, but cannot start anything new. Restrict, or lift it. */
export function RestrictAction({
  kind,
  id,
  name,
  restricted,
  onDone,
}: RestrictActionProps) {
  const action = useRestrictAction(kind, id, onDone);
  const limits = kind === "user" ? copy.limitsUser : copy.limitsVendor;

  if (restricted) {
    return (
      <AdminConfirmAction
        inline
        label={copy.lift}
        icon={ShieldCheck}
        dialogVariant="success"
        tone="success"
        title={formatLabel(copy.liftTitle, { name })}
        description={copy.liftBody}
        onConfirm={action.lift}
      />
    );
  }
  return (
    <AdminConfirmAction
      inline
      label={copy.action}
      icon={ShieldAlert}
      dialogVariant="warning"
      tone="archive"
      title={formatLabel(copy.title, { name })}
      description={formatLabel(copy.body, { limits })}
      requireReason
      reasonLabel={copy.reason}
      reasonLimits={ADMIN_REASON_LIMITS}
      onConfirm={action.restrict}
    />
  );
}
