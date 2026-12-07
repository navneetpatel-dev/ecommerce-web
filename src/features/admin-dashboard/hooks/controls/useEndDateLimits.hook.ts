"use client";

import { useState } from "react";

const YEAR_MS = 365 * 24 * 60 * 60 * 1000;
const isoDay = (date: Date) => date.toISOString().slice(0, 10);

/** The earliest and latest moment an end date may take, fixed when the field first shows so the calendar does not shift under a picker. */
export function useEndDateLimits() {
  const [limits] = useState(() => ({
    min: new Date().toISOString(),
    maxDate: isoDay(new Date(Date.now() + YEAR_MS)),
  }));
  return limits;
}
