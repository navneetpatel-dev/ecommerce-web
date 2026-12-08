import { Monitor, Smartphone } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import type { SessionViewModel } from "../../hooks/security/useSecuritySection.hook";
import { securitySectionStyles as styles } from "../../styles/security/securitySection.styles";

interface SessionRowProps {
  session: SessionViewModel;
  onRevoke: (family: string) => void;
}

export function SessionRow({ session, onRevoke }: SessionRowProps) {
  const handleRevokeClick = () => {
    onRevoke(session.family);
  };
  const DeviceIcon = session.isHandheld ? Smartphone : Monitor;

  return (
    <li className={styles.sessionRow(session.isCurrent)}>
      <span className={styles.deviceIcon(session.isCurrent)}>
        <DeviceIcon size={18} strokeWidth={1.5} aria-hidden />
      </span>
      <div className={styles.sessionDetails}>
        <p className={styles.deviceName}>
          {session.device}
          {session.isCurrent && (
            <span className={styles.currentDeviceBadge}>This device</span>
          )}
        </p>
        <p className={styles.sessionMeta}>
          Last active{" "}
          <time dateTime={session.lastUsedAt}>
            {session.formattedLastActive}
          </time>
        </p>
        <p className={styles.sessionIp}>IP {session.ip}</p>
      </div>
      {!session.isCurrent && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className={styles.revokeButton}
          aria-label={`Revoke ${session.device} session`}
          onClick={handleRevokeClick}
        >
          Revoke
        </Button>
      )}
    </li>
  );
}
