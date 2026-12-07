"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/shared/utils/dom/cn";
import {
  joinAriaIds,
  useFieldControl,
} from "@/shared/components/forms/fieldControl.context";
import { inputStyles } from "../../styles/ui/input.styles";
import {
  sanitizeNumericText,
  stripLeadingZeros,
} from "@/shared/utils/validation/sanitizeNumericInput";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  /** Strip leading zeros (e.g. 01000 -> 1000). Enabled automatically for type="number". */
  normalizeNumeric?: boolean | "integer" | "decimal";
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, normalizeNumeric, onChange, ...props }, ref) => {
    const field = useFieldControl();
    const isInvalid = Boolean(error || field?.invalid);
    const ariaInvalid = props["aria-invalid"] ?? (isInvalid ? true : undefined);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (type === "number") {
        const next = stripLeadingZeros(event.target.value);
        if (next !== event.target.value) {
          event.target.value = next;
        }
      } else if (normalizeNumeric) {
        const next = sanitizeNumericText(event.target.value, {
          allowDecimal: normalizeNumeric !== "integer",
        });
        if (next !== event.target.value) {
          event.target.value = next;
        }
      }
      onChange?.(event);
    };

    return (
      <input
        type={type}
        className={cn(
          inputStyles.base,
          type === "number" && inputStyles.number,
          (type === "date" || type === "datetime-local" || type === "time") &&
            inputStyles.dateTime,
          isInvalid ? inputStyles.error : inputStyles.normal,
          className,
        )}
        ref={ref}
        {...props}
        onChange={handleChange}
        id={props.id ?? field?.controlId}
        aria-invalid={ariaInvalid}
        aria-describedby={joinAriaIds(
          props["aria-describedby"],
          field?.describedById,
        )}
      />
    );
  },
);
Input.displayName = "Input";

interface PasswordInputProps extends Omit<InputProps, "type"> {
  visible: boolean;
  inputType: string;
  showLabel: string;
  onVisibilityToggle: () => void;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    { className, visible, inputType, showLabel, onVisibilityToggle, ...props },
    ref,
  ) => {
    const visibilityIcon = visible ? (
      <EyeOff size={18} strokeWidth={1.5} aria-hidden />
    ) : (
      <Eye size={18} strokeWidth={1.5} aria-hidden />
    );

    return (
      <div className={inputStyles.passwordWrapper}>
        <Input
          ref={ref}
          type={inputType}
          className={cn(inputStyles.passwordInput, className)}
          {...props}
        />
        <button
          type="button"
          onClick={onVisibilityToggle}
          className={inputStyles.passwordToggle}
          aria-label={showLabel}
          aria-pressed={visible}
        >
          {visibilityIcon}
        </button>
      </div>
    );
  },
);
PasswordInput.displayName = "PasswordInput";

export { Input, PasswordInput };
export type { PasswordInputProps };
export { SearchInput, type SearchInputProps } from "./SearchInput.component";
