"use client";

import { Button } from "@/shared/components/ui/button";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminPanelStyles as panel } from "../../../styles/controls/adminDetailLayout.styles";
import { adminActivityStyles as styles } from "../../../styles/controls/adminActivity.styles";
import { useAdminActivityTimeline } from "../../../hooks/controls/useAdminActivityTimeline.hook";
import type {
  ActivityEntry,
  AdminEntityKind,
} from "../../../types/controls/adminControls.types";
import { AdminRecordList } from "../AdminRecordList.component";
import { AdminActivityItem } from "./AdminActivityItem.component";

const copy = adminControlsLabels.activity;

interface AdminActivityTimelineProps {
  kind: AdminEntityKind;
  entityId: string;
}

const entryKey = (entry: ActivityEntry) => entry.id;
const renderEntry = (entry: ActivityEntry) => (
  <AdminActivityItem entry={entry} />
);

/** The audit trail of one user or vendor, newest first. */
export function AdminActivityTimeline({
  kind,
  entityId,
}: AdminActivityTimelineProps) {
  const state = useAdminActivityTimeline(kind, entityId);
  const { activity } = state;

  return (
    <section className={panel.section} aria-labelledby={`activity-${entityId}`}>
      <h2 id={`activity-${entityId}`} className={panel.title}>
        {copy.title}
      </h2>
      <p className={panel.hint}>{copy.hint}</p>

      {activity.isError ? (
        <QueryErrorAlert
          error={activity.error}
          fallback={copy.couldNotLoad}
          onRetry={activity.refetch}
        />
      ) : state.items.length === 0 && !activity.isPending ? (
        <p className={panel.empty}>{copy.empty}</p>
      ) : (
        <AdminRecordList
          items={state.items}
          getKey={entryKey}
          renderItem={renderEntry}
        />
      )}

      {state.totalPages > 1 ? (
        <div className={styles.pager}>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={state.page <= 1}
            onClick={state.goPrevious}
          >
            {copy.previous}
          </Button>
          <span>
            {formatLabel(copy.page, {
              page: state.page,
              total: state.totalPages,
            })}
          </span>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={state.page >= state.totalPages}
            onClick={state.goNext}
          >
            {copy.next}
          </Button>
        </div>
      ) : null}
    </section>
  );
}
