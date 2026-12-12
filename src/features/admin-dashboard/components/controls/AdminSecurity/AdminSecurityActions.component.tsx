"use client";

import { ADMIN_REASON_LIMITS } from "../../../constants/reasonLimits";
import { KeyRound, LogOut, Shield } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import { Label } from "@/shared/components/ui/label";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminPanelStyles as panel } from "../../../styles/controls/adminDetailLayout.styles";
import { userSecurityStyles as styles } from "../../../styles/controls/userSecurity.styles";
import { useAdminSecurityActions } from "../../../hooks/controls/useAdminSecurityActions.hook";
import { AdminConfirmAction } from "../../shared/AdminConfirmAction.component";
import { AdminMessageAction } from "../AdminMessageAction.component";
import type {
  AdminEntityKind,
  ForcePasswordResetMode,
} from "../../../types/controls/adminControls.types";

const copy = adminControlsLabels.security;

interface AdminSecurityActionsProps {
  kind: AdminEntityKind;
  entityId: string;
  name: string;
  /** True for an account an admin may not sign out or reset (their own, or a Super Admin's). */
  readOnly: boolean;
  canResetPassword: boolean;
}

/** Sign out everywhere, force a password reset, or send a message. */
export function AdminSecurityActions({
  kind,
  entityId,
  name,
  readOnly,
  canResetPassword,
}: AdminSecurityActionsProps) {
  const actions = useAdminSecurityActions(kind, entityId);
  const changeMode = (value: string) =>
    actions.setMode(value as ForcePasswordResetMode);

  return (
    <section
      className={panel.section}
      aria-labelledby={`security-actions-${entityId}`}
    >
      <div className={panel.titleRow}>
        <Shield className={panel.titleIcon} aria-hidden />
        <h2 id={`security-actions-${entityId}`} className={panel.title}>
          {copy.actionsTitle}
        </h2>
      </div>
      <div className={styles.actions}>
        {readOnly ? null : (
          <>
            <AdminConfirmAction
              inline
              label={copy.signOutEverywhere}
              icon={LogOut}
              dialogVariant="warning"
              tone="neutral"
              title={copy.signOutTitle}
              description={formatLabel(copy.signOutBody, { name })}
              requireReason
              reasonLabel={copy.reasonLogged}
              reasonLimits={ADMIN_REASON_LIMITS}
              onConfirm={actions.signOutEverywhere}
            />
            <AdminConfirmAction
              inline
              label={copy.resetPassword}
              disabled={!canResetPassword}
              disabledHint={
                !canResetPassword ? copy.resetUnavailable : undefined
              }
              icon={KeyRound}
              dialogVariant="warning"
              tone="neutral"
              title={copy.resetTitle}
              description={formatLabel(copy.resetBody, { name })}
              requireReason
              reasonLabel={copy.reasonLogged}
              reasonLimits={ADMIN_REASON_LIMITS}
              onOpen={actions.resetMode}
              onConfirm={actions.forcePasswordReset}
            >
              <RadioGroup
                value={actions.mode}
                onValueChange={changeMode}
                className={styles.modeChoice}
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem
                    id={`reset-require-${entityId}`}
                    value="REQUIRE_CHANGE"
                  />
                  <Label htmlFor={`reset-require-${entityId}`}>
                    {copy.resetModeRequire}
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem
                    id={`reset-link-${entityId}`}
                    value="SEND_LINK"
                  />
                  <Label htmlFor={`reset-link-${entityId}`}>
                    {copy.resetModeLink}
                  </Label>
                </div>
              </RadioGroup>
            </AdminConfirmAction>
            <AdminMessageAction kind={kind} entityId={entityId} name={name} />
          </>
        )}
      </div>
    </section>
  );
}
