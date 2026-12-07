import { userSecurityStyles as styles } from "../../../styles/controls/userSecurity.styles";
import type {
  AdminEntityKind,
  AdminSession,
} from "../../../types/controls/adminControls.types";
import { AdminSessionRow } from "./AdminSessionRow.component";

interface AdminSessionListProps {
  kind: AdminEntityKind;
  entityId: string;
  sessions: AdminSession[];
  disabled: boolean;
}

/** The rows of a person's signed-in sessions. */
export function AdminSessionList({
  kind,
  entityId,
  sessions,
  disabled,
}: AdminSessionListProps) {
  return (
    <ul className={styles.sessionList}>
      {sessions.map((session) => (
        <AdminSessionRow
          key={session.family}
          kind={kind}
          entityId={entityId}
          session={session}
          disabled={disabled}
        />
      ))}
    </ul>
  );
}
