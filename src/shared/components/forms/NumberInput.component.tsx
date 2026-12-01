"use client";

import * as React from "react";
import { cn } from "@/shared/utils/dom/cn";
import { NumberInputSteppers } from "./NumberInputSteppers.component";

import { numberInputStyles } from "../../styles/forms/numberInput.styles";

import type { NumberInputProps } from "./numberInput.types";
export type { NumberInputProps } from "./numberInput.types";
import { useNumberInput } from "../../hooks/forms/useNumberInput.hook";

/**
 * Classy number field: no native spinners, optional prefix/suffix,
 * vertical steppers + ArrowUp/ArrowDown keyboard support.
 */
export const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  (
    {
      className,
      value,
      onChange,
      prefix,
      suffix,
      min,
      max,
      step = 1,
      showSteppers = true,
      allowOutOfRange = false,
      error,
      disabled,
      id,
      "aria-describedby": ownAria,
      onBlur,
      onFocus,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const {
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
    } = useNumberInput({
      value,
      onChange,
      min,
      max,
      step,
      allowOutOfRange,
      disabled,
      onBlur,
      onFocus,
      onKeyDown,
      "aria-describedby": ownAria,
    });

    return (
      <div
        className={cn(
          numberInputStyles.container,
          error
            ? numberInputStyles.borderError
            : numberInputStyles.borderDefault,
          disabled && numberInputStyles.disabled,
          className,
        )}
      >
        {prefix ? (
          <span className={numberInputStyles.prefix}>{prefix}</span>
        ) : null}

        <input
          {...props}
          ref={ref}
          id={id ?? fieldControl?.controlId}
          type="text"
          inputMode="decimal"
          disabled={disabled}
          value={display}
          /* Announces as a spinbutton; aria-valuenow is omitted while empty. */
          role="spinbutton"
          aria-valuenow={numeric}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-invalid={error || fieldControl?.invalid ? true : undefined}
          aria-describedby={describedBy}
          className={numberInputStyles.input}
          onFocus={beginDraft}
          onChange={handleInput}
          onBlur={endDraft}
          onKeyDown={handleKeyDown}
        />

        {suffix ? (
          <span className={numberInputStyles.suffix}>{suffix}</span>
        ) : null}

        {showSteppers ? (
          <NumberInputSteppers
            disabled={disabled}
            atMin={atMin}
            atMax={atMax}
            onBump={bump}
          />
        ) : null}
      </div>
    );
  },
);
NumberInput.displayName = "NumberInput";
