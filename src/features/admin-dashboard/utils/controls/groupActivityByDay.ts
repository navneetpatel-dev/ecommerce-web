import { formatDate } from "@/shared/utils/formatting/formatDate";
import type { ActivityEntry } from "../../types/controls/adminControls.types";

export interface ActivityDay {
  day: string;
  entries: ActivityEntry[];
}

/** Splits an already newest-first page of the audit trail into calendar days. */
export function groupActivityByDay(
  entries: readonly ActivityEntry[],
): ActivityDay[] {
  const days: ActivityDay[] = [];
  for (const entry of entries) {
    const day = formatDate(entry.createdAt);
    const current = days[days.length - 1];
    if (current?.day === day) current.entries.push(entry);
    else days.push({ day, entries: [entry] });
  }
  return days;
}
