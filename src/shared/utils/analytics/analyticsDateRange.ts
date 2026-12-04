import type { AnalyticsDatePreset } from "@/shared/api/types";

export type AnalyticsQuickRange = Exclude<AnalyticsDatePreset, "custom">;

export const DEFAULT_ANALYTICS_RANGE = "30d";

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Format a Date as YYYY-MM-DD in IST calendar days. */
export function toIstDateInputValue(date: Date): string {
  const ist = new Date(date.getTime() + IST_OFFSET_MS);
  return ist.toISOString().slice(0, 10);
}

/** Resolve preset (`7d`, `30d`, `90d`, `month`) into `{ from, to }` YYYY-MM-DD strings. */
export function resolveAnalyticsDatePreset(
  preset: AnalyticsQuickRange,
  now = new Date(),
): { from: string; to: string; windowDays: number } {
  const to = toIstDateInputValue(now);
  if (preset === "month") {
    const ist = new Date(now.getTime() + IST_OFFSET_MS);
    const year = ist.getUTCFullYear();
    const month = String(ist.getUTCMonth() + 1).padStart(2, "0");
    const day = ist.getUTCDate();
    return { from: `${year}-${month}-01`, to, windowDays: day };
  }
  const windowDays = preset === "7d" ? 7 : preset === "90d" ? 90 : 30;
  const from = toIstDateInputValue(
    new Date(now.getTime() - (windowDays - 1) * DAY_MS),
  );
  return { from, to, windowDays };
}

/** Read older preset links and fill missing endpoints so the calendar stays usable. */
export function readAnalyticsDateRange(
  preset: string | null,
  from: string | null,
  to: string | null,
) {
  const selectedPreset: AnalyticsQuickRange =
    preset === "7d" || preset === "90d" || preset === "month"
      ? preset
      : DEFAULT_ANALYTICS_RANGE;

  if (preset !== "custom" || (!from && !to)) {
    return {
      preset: selectedPreset,
      ...resolveAnalyticsDatePreset(selectedPreset),
    };
  }

  // Older links may specify only an end date. Use the 30 days ending there.
  const endDate = to ? new Date(`${to}T00:00:00Z`) : new Date();
  const fallback = resolveAnalyticsDatePreset(
    DEFAULT_ANALYTICS_RANGE,
    Number.isNaN(endDate.getTime()) ? new Date() : endDate,
  );

  return {
    preset: "custom" as const,
    from: from || fallback.from,
    to: to || fallback.to,
  };
}
