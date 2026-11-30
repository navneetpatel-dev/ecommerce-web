"use client";

import { useState } from "react";
import {
  HOURS,
  MINUTES,
  parseValue,
  roundMinute,
  startOfDay,
  toDateOnly,
  toIso,
} from "../../utils/date-time-picker/utils";

type PickerMode = "date" | "datetime";

function atTime(day: Date, hour: string, minute: string) {
  const next = new Date(day);
  next.setHours(Number(hour), Number(minute), 0, 0);
  return next;
}

const hourOf = (date: Date) => String(date.getHours()).padStart(2, "0");
const minuteOf = (date: Date) =>
  String(roundMinute(date.getMinutes())).padStart(2, "0");

/** State machine for DateTimePicker: view month/day/time, apply + sync logic. */
export function useDateTimePicker(
  value: string | undefined,
  mode: PickerMode,
  onChange: (value: string) => void,
  min?: string,
  maxDate?: string,
) {
  const selected = parseValue(value);
  const initial = selected ?? new Date();
  const minimum = parseValue(min);
  const maximumDay = parseValue(maxDate);
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(initial.getFullYear());
  const [viewMonth, setViewMonth] = useState(initial.getMonth());
  const [draftDay, setDraftDay] = useState<Date>(startOfDay(initial));
  const [hour, setHour] = useState(hourOf(initial));
  const [minute, setMinute] = useState(minuteOf(initial));

  const isTooEarly = (date: Date) => minimum !== null && date < minimum;
  const isTooLate = (day: Date) => maximumDay !== null && day > maximumDay;
  const isDayDisabled = (day: Date) =>
    isTooEarly(mode === "date" ? day : atTime(day, "23", "55")) ||
    isTooLate(day);
  const isHourDisabled = (h: string) => isTooEarly(atTime(draftDay, h, "55"));
  const isMinuteDisabled = (m: string) => isTooEarly(atTime(draftDay, hour, m));
  const previousMonthDisabled = isTooEarly(
    mode === "date"
      ? new Date(viewYear, viewMonth, 0)
      : new Date(viewYear, viewMonth, 0, 23, 55),
  );
  const nextMonthDisabled = isTooLate(new Date(viewYear, viewMonth + 1, 1));

  const resolveTime = (day: Date, h: string, m: string) => {
    if (!isTooEarly(atTime(day, h, m))) return { hour: h, minute: m };
    const nextHour = HOURS.find(
      (candidate) => !isTooEarly(atTime(day, candidate, "55")),
    );
    if (nextHour === undefined) return;
    const nextMinute = MINUTES.find(
      (candidate) => !isTooEarly(atTime(day, nextHour, candidate)),
    );
    if (nextMinute !== undefined) return { hour: nextHour, minute: nextMinute };
  };

  const syncFromValue = () => {
    const base = selected ?? new Date();
    let day = startOfDay(base);
    let nextHour = hourOf(base);
    let nextMinute = minuteOf(base);
    if (maximumDay && isTooLate(day)) day = maximumDay;
    if (minimum && isDayDisabled(day)) {
      day = startOfDay(minimum);
      nextHour = "00";
      nextMinute = "00";
      if (isDayDisabled(day)) day.setDate(day.getDate() + 1);
    }
    const time = resolveTime(day, nextHour, nextMinute);
    setViewYear(day.getFullYear());
    setViewMonth(day.getMonth());
    setDraftDay(day);
    setHour(time?.hour ?? nextHour);
    setMinute(time?.minute ?? nextMinute);
  };

  const apply = (day: Date, h: string, m: string, close = false) => {
    if (isDayDisabled(day)) return;
    if (mode === "date") {
      onChange(toDateOnly(day));
      if (close) setOpen(false);
      return;
    }
    const next = atTime(day, h, m);
    if (!isTooEarly(next)) onChange(toIso(next));
  };

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const handleOpenChange = (next: boolean) => {
    if (next) syncFromValue();
    setOpen(next);
  };

  const handleSelectDay = (day: Date) => {
    if (isDayDisabled(day)) return;
    if (mode === "date") {
      setDraftDay(day);
      apply(day, hour, minute, true);
      return;
    }
    const time = resolveTime(day, hour, minute);
    if (!time) return;
    setDraftDay(day);
    setHour(time.hour);
    setMinute(time.minute);
    apply(day, time.hour, time.minute);
  };

  const handleHourChange = (nextHour: string) => {
    if (isHourDisabled(nextHour)) return;
    const nextMinute = isTooEarly(atTime(draftDay, nextHour, minute))
      ? MINUTES.find(
          (candidate) => !isTooEarly(atTime(draftDay, nextHour, candidate)),
        )
      : minute;
    if (nextMinute === undefined) return;
    setHour(nextHour);
    setMinute(nextMinute);
    apply(draftDay, nextHour, nextMinute);
  };

  const handleMinuteChange = (nextMinute: string) => {
    if (isMinuteDisabled(nextMinute)) return;
    setMinute(nextMinute);
    apply(draftDay, hour, nextMinute);
  };

  const handlePreviousMonth = () => {
    if (!previousMonthDisabled) shiftMonth(-1);
  };

  const handleNextMonth = () => {
    if (!nextMonthDisabled) shiftMonth(1);
  };

  const handleDone = () => {
    setOpen(false);
  };

  return {
    open,
    selected,
    viewYear,
    viewMonth,
    draftDay,
    hour,
    minute,
    previousMonthDisabled,
    nextMonthDisabled,
    isDayDisabled,
    isHourDisabled,
    isMinuteDisabled,
    handleOpenChange,
    handleSelectDay,
    handleHourChange,
    handleMinuteChange,
    handlePreviousMonth,
    handleNextMonth,
    handleDone,
  };
}
