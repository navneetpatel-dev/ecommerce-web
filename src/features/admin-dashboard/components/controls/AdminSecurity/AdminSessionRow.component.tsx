"use client";

import { Laptop } from "lucide-react";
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
      <div className={styles.sessionLeft}>
        <span className={styles.sessionIconWrap} aria-hidden>
          <Laptop className="size-4" />
        </span>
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
      </div>
      {disabled ? null : (
        <AdminConfirmAction
          inline
          label={copy.endSession}
          dialogVariant="warning"
          triggerClassName="h-8 min-h-8 max-h-8 px-2.5 sm:px-2.5 text-caption sm:text-caption [&_svg]:!size-3.5"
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
