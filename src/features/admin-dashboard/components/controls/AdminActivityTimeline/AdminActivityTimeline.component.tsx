"use client";

import { History } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminPanelStyles as panel } from "../../../styles/controls/adminDetailLayout.styles";
import { useAdminActivityTimeline } from "../../../hooks/controls/useAdminActivityTimeline.hook";
import type {
  ActivityEntry,
  AdminEntityKind,
} from "../../../types/controls/adminControls.types";
import { AdminPager } from "../AdminPager.component";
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
      <div className={panel.titleRow}>
        <History className={panel.titleIcon} aria-hidden />
        <h2 id={`activity-${entityId}`} className={panel.title}>
          {copy.title}
        </h2>
      </div>
      <p className={panel.hint}>{copy.hint}</p>

      {activity.isPending ? (
        <Skeleton className={panel.skeletonLg} />
      ) : activity.isError ? (
        <QueryErrorAlert
          error={activity.error}
          fallback={copy.couldNotLoad}
          onRetry={activity.refetch}
        />
      ) : state.items.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <History className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>{copy.empty}</p>
        </div>
      ) : (
        <AdminRecordList
          items={state.items}
          getKey={entryKey}
          renderItem={renderEntry}
        />
      )}

      <AdminPager
        page={state.page}
        totalPages={state.totalPages}
        onPrevious={state.goPrevious}
        onNext={state.goNext}
        disabled={activity.isFetching}
      />
    </section>
  );
}
