"use client";

import { LogIn } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { ADMIN_REASON_LIMITS } from "../../../constants/reasonLimits";
import { impersonateUserButtonStyles } from "../../../styles/users/impersonateUserButton.styles";
import { useImpersonateUserButton } from "../../../hooks/users/useImpersonateUserButton.hook";
import { AdminConfirmAction } from "../../shared/AdminConfirmAction.component";

export interface ImpersonateUserButtonProps {
  userId: string;
  /** Shown instead of "Log in as this user", for a store's owner. */
  label?: string;
}

const copy = adminCustomerControlsLabels.impersonate;

/** Support "log in as user" trigger: asks for a written reason first. Only rendered for callers with USER_IMPERSONATE. */
export function ImpersonateUserButton({
  userId,
  label,
}: ImpersonateUserButtonProps) {
  const { isAllowed, starting, error, handleStartImpersonation } =
    useImpersonateUserButton(userId);

  if (!isAllowed) return null;

  return (
    <div className={impersonateUserButtonStyles.root}>
      <AdminConfirmAction
        inline
        label={label ?? LABELS.impersonateUser}
        icon={LogIn}
        dialogVariant="warning"
        tone="neutral"
        title={copy.title}
        description={copy.body}
        disabled={starting}
        requireReason
        reasonLabel={copy.reason}
        reasonLimits={ADMIN_REASON_LIMITS}
        onConfirm={handleStartImpersonation}
      />
      <p className={impersonateUserButtonStyles.hint}>
        {LABELS.impersonateUserHint}
      </p>
      {error ? (
        <p role="alert" className={impersonateUserButtonStyles.error}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
