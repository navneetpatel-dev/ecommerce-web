"use client";
import * as React from "react";
import {
  joinAriaIds,
  useFieldControl,
} from "../../components/forms/fieldControl.context";
import type { NumberInputProps } from "../../components/forms/numberInput.types";
import { clamp, parseValue } from "../../utils/validation/numberInputMath";
import { stripLeadingZeros } from "../../utils/validation/sanitizeNumericInput";
export function useNumberInput({
  value,
  onChange,
  min,
  max,
  step = 1,
  allowOutOfRange = false,
  disabled,
  onBlur,
  onFocus,
  onKeyDown,
  "aria-describedby": ownAria,
}: NumberInputProps) {
  const fieldControl = useFieldControl();
  const describedBy = joinAriaIds(ownAria, fieldControl?.describedById);
  const [draft, setDraft] = React.useState<string | null>(null);

  const committed =
    value === null ||
    value === undefined ||
    (typeof value === "number" && Number.isNaN(value))
      ? ""
      : String(value);

  const display = draft ?? committed;
  const numeric = parseValue(display);
  const atMin = min != null && numeric != null && numeric <= min;
  const atMax = max != null && numeric != null && numeric >= max;

  const beginDraft = (e: React.FocusEvent<HTMLInputElement>) => {
    setDraft(committed);
    onFocus?.(e);
  };
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = stripLeadingZeros(e.target.value);
    if (raw !== "" && !/^-?\d*\.?\d*$/.test(raw)) return;

    if (raw.trim() === "") {
      setDraft(null);
      onChange(undefined);
      return;
    }

    const parsed = parseValue(raw);
    if (parsed === undefined) {
      setDraft(raw);
      return;
    }

    if (!allowOutOfRange && max != null && parsed > max) {
      setDraft(null);
      onChange(max);
      return;
    }

    if (!allowOutOfRange && min != null && parsed < min) {
      const minDigits = String(Math.floor(min)).length;
      const couldReachMin =
        /^\d+$/.test(raw) &&
        Number(raw + "9".repeat(Math.max(0, minDigits - raw.length))) >= min;
      if (!couldReachMin) {
        setDraft(null);
        onChange(min);
        return;
      }
    }

    setDraft(raw);
    onChange(parsed);
  };

  const endDraft = (e: React.FocusEvent<HTMLInputElement>) => {
    commitDraft(draft ?? display);
    onBlur?.(e);
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      bump(1);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      bump(-1);
    }
    onKeyDown?.(e);
  };

  const bump = (dir: 1 | -1) => {
    if (disabled) return;
    if (dir === 1 && atMax) return;
    if (dir === -1 && atMin) return;
    const base = numeric ?? (dir === 1 ? (min ?? 0) : (max ?? 0));
    const next = clamp(Number((base + dir * step).toFixed(6)), min, max);
    setDraft(null);
    onChange(next);
  };

  const commitDraft = (raw: string) => {
    setDraft(null);
    const parsed = parseValue(raw);
    if (parsed === undefined) {
      onChange(undefined);
      return;
    }
    onChange(allowOutOfRange ? parsed : clamp(parsed, min, max));
  };

  return {
    fieldControl,
    describedBy,
    display,
    numeric,
    atMin,
    atMax,
    beginDraft,
    handleInput,
    endDraft,
    handleKeyDown,
    bump,
  };
}
