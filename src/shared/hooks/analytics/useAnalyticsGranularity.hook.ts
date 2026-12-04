"use client";

import { useState } from "react";
import { LABELS } from "@/shared/constants/labels";

type Granularity = "day" | "month";

export function useAnalyticsGranularity(monthlyAvailable: boolean) {
  const [groupBy, setGroupBy] = useState<Granularity>("day");
  return {
    groupBy: monthlyAvailable ? groupBy : "day",
    options: [
      { value: "day", label: LABELS.analyticsDay },
      {
        value: "month",
        label: LABELS.analyticsMonth,
        disabled: !monthlyAvailable,
      },
    ] satisfies { value: Granularity; label: string; disabled?: boolean }[],
    setGroupBy,
  };
}
