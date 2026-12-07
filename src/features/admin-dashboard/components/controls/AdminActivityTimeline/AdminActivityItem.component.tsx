import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminActivityStyles as styles } from "../../../styles/controls/adminActivity.styles";
import { describeActivity } from "../../../utils/controls/describeActivity";
import type { ActivityEntry } from "../../../types/controls/adminControls.types";

const copy = adminControlsLabels.activity;

export function AdminActivityItem({ entry }: { entry: ActivityEntry }) {
  const view = describeActivity(entry);
  return (
    <li className={styles.item}>
      <div className={styles.headline}>
        <span className={styles.title}>{view.title}</span>
        <time className={styles.time} dateTime={entry.createdAt}>
          {formatDateTime(entry.createdAt)}
        </time>
      </div>
      {view.detail ? <p className={styles.detail}>{view.detail}</p> : null}
      <div className={styles.tags}>
        {entry.actorName && !view.automatic ? (
          <span className={styles.tag}>
            {formatLabel(copy.by, { name: entry.actorName })}
          </span>
        ) : null}
        {view.automatic ? (
          <span className={styles.tag}>{copy.automatic}</span>
        ) : null}
        {view.support ? (
          <span className={styles.tag}>{copy.support}</span>
        ) : null}
      </div>
    </li>
  );
}
