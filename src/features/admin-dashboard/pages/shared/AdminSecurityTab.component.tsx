"use client";

import { AdminSecurityActions } from "../../components/controls/AdminSecurity/AdminSecurityActions.component";
import { AdminSessionsCard } from "../../components/controls/AdminSecurity/AdminSessionsCard.component";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import type { AdminEntityKind } from "../../types/controls/adminControls.types";

interface AdminSecurityTabProps {
  kind: AdminEntityKind;
  entityId: string;
  name: string;
  /** True for an account an admin may not act on (their own, or a Super Admin's). */
  readOnly: boolean;
  canResetPassword: boolean;
}

/** Signed-in devices and the actions that end them or force a password reset: the same for a customer and a store. */
export function AdminSecurityTab({
  kind,
  entityId,
  name,
  readOnly,
  canResetPassword,
}: AdminSecurityTabProps) {
  return (
    <div className={panel.stack}>
      <AdminSecurityActions
        kind={kind}
        entityId={entityId}
        name={name}
        readOnly={readOnly}
        canResetPassword={canResetPassword}
      />
      <AdminSessionsCard kind={kind} entityId={entityId} readOnly={readOnly} />
    </div>
  );
}
