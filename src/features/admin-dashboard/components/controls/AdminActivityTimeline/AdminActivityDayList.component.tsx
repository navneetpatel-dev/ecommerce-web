import { adminActivityStyles as styles } from "../../../styles/controls/adminActivity.styles";
import type { ActivityEntry } from "../../../types/controls/adminControls.types";
import { groupActivityByDay } from "../../../utils/controls/groupActivityByDay";
import { AdminActivityItem } from "./AdminActivityItem.component";

/** The audit trail as a timeline under one heading per day. */
export function AdminActivityDayList({
  entries,
}: {
  entries: readonly ActivityEntry[];
}) {
  const days = groupActivityByDay(entries);
  return (
    <div className={styles.days}>
      {days.map(({ day, entries: dayEntries }) => (
        <div key={day} className={styles.day}>
          <h3 className={styles.dayHeading}>{day}</h3>
          <ul>
            {dayEntries.map((entry) => (
              <AdminActivityItem key={entry.id} entry={entry} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
