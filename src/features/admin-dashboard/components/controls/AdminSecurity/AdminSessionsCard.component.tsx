"use client";

import { Skeleton } from "@/shared/components/ui/skeleton";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminPanelStyles as panel } from "../../../styles/controls/adminDetailLayout.styles";
import { useAdminSessions } from "../../../api/controls/adminControls.queries";
import type { AdminEntityKind } from "../../../types/controls/adminControls.types";
import { AdminSectionCard } from "../AdminSectionCard.component";
import { AdminSessionList } from "./AdminSessionList.component";

const copy = adminControlsLabels.security;

interface AdminSessionsCardProps {
  kind: AdminEntityKind;
  entityId: string;
  /** True for an account an admin may not act on (their own, or a Super Admin's). */
  readOnly: boolean;
}

/** Where this person is signed in, with the option to end one session. */
export function AdminSessionsCard({
  kind,
  entityId,
  readOnly,
}: AdminSessionsCardProps) {
  const sessions = useAdminSessions(kind, entityId);
  const items = sessions.data ?? [];
  return (
    <AdminSectionCard
      id={`sessions-${entityId}`}
      title={copy.sessionsTitle}
      hint={copy.sessionsHint}
      error={sessions.error}
      errorFallback={copy.couldNotLoadSessions}
      onRetry={sessions.refetch}
    >
      {sessions.isPending ? (
        <Skeleton className={panel.skeletonSm} />
      ) : items.length === 0 ? (
        <p className={panel.empty}>{copy.noSessions}</p>
      ) : (
        <AdminSessionList
          kind={kind}
          entityId={entityId}
          sessions={items}
          disabled={readOnly}
        />
      )}
    </AdminSectionCard>
  );
}
