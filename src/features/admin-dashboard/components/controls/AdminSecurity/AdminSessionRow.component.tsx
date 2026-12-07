"use client";

import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { userSecurityStyles as styles } from "../../../styles/controls/userSecurity.styles";
import { useRevokeAdminSession } from "../../../api/controls/adminControls.queries";
import { AdminConfirmAction } from "../../shared/AdminConfirmAction.component";
import type {
  AdminEntityKind,
  AdminSession,
} from "../../../types/controls/adminControls.types";

const copy = adminControlsLabels.security;

export function AdminSessionRow({
  kind,
  entityId,
  session,
  disabled,
}: {
  kind: AdminEntityKind;
  entityId: string;
  session: AdminSession;
  disabled: boolean;
}) {
  const revoke = useRevokeAdminSession(kind, entityId);
  const end = async () => {
    await revoke.mutateAsync(session.family);
  };
  return (
    <li className={styles.sessionItem}>
      <div className={styles.sessionInfo}>
        <p className={styles.sessionDevice}>{session.device}</p>
        <p className={styles.sessionMeta}>
          {formatLabel(copy.signedIn, {
            when: formatDateTime(session.signedInAt),
          })}
          {session.lastUsedAt
            ? ` · ${formatLabel(copy.lastUsed, { when: formatDateTime(session.lastUsedAt) })}`
            : ""}
          {session.ipAddress ? ` · ${session.ipAddress}` : ""}
          {session.userName ? ` · ${session.userName}` : ""}
        </p>
      </div>
      {disabled ? null : (
        <AdminConfirmAction
          inline
          label={copy.endSession}
          dialogVariant="warning"
          title={copy.endSessionTitle}
          description={formatLabel(copy.endSessionBody, {
            device: session.device,
          })}
          onConfirm={end}
        />
      )}
    </li>
  );
}
