import type * as React from "react";
export interface NumberInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "onChange" | "size"
> {
  value: number | string | null | undefined;
  onChange: (value: number | undefined) => void;
  /** Shown before the value (e.g. ₹). */
  prefix?: string;
  /** Shown after the value (e.g. %). */
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
  /** Soft up/down steppers (default true). */
  showSteppers?: boolean;
  /**
   * When true, typing or blurring values outside [min, max] is not clamped so
   * the parent form can display inline validation errors instead of silently
   * rewriting the user's input. Steppers still respect [min, max].
   */
  allowOutOfRange?: boolean;
  error?: boolean;
}
