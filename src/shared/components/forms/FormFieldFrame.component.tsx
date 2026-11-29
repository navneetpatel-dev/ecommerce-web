import { useId, type ReactNode } from "react";
import { Label } from "@/shared/components/ui/label";
import { cn } from "@/shared/utils/dom/cn";
import { CharacterCount } from "./CharacterCount.component";
import { FieldControlProvider } from "./fieldControl.context";
import { formFieldFrameStyles } from "../../styles/forms/forms.styles";

interface FormFieldFrameProps {
  label?: string;
  htmlFor?: string;
  required?: boolean;
  error?: string;
  hint?: string;
  /** `warning`: the hint says what saving this field will do. */
  hintTone?: "warning";
  children: ReactNode;
  className?: string;
  labelAction?: ReactNode;
  footerAction?: ReactNode;
  /** Shows "12 / 200" under the control; pass the field's current value and its limit. */
  counter?: { value: string; max: number };
}

function RequiredMark() {
  return (
    <span className={formFieldFrameStyles.requiredMark} aria-hidden>
      {" "}
      *
    </span>
  );
}

/**
 * Label + control slot + optional required mark, error, and hint.
 * Replaces duplicated Field / RequiredMark / FieldError helpers across forms.
 */
export function FormFieldFrame({
  label,
  htmlFor,
  required,
  error,
  hint,
  hintTone,
  children,
  className,
  labelAction,
  footerAction,
  counter,
}: FormFieldFrameProps) {
  // React's useId contains ":" / "«»" — legal in ids, awkward in selectors and
  // e2e locators — strip them so the id stays copy-pasteable and CSS-safe.
  const generatedId = `field-${useId().replace(/[:«»]/g, "")}`;
  const controlId = htmlFor ?? generatedId;
  const errorId = error ? `${controlId}-error` : undefined;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const counterId = counter ? `${controlId}-count` : undefined;
  const describedById =
    [errorId, hintId, counterId].filter(Boolean).join(" ") || undefined;

  const labelNode = label ? (
    <Label htmlFor={controlId}>
      {label}
      {required ? <RequiredMark /> : null}
    </Label>
  ) : null;

  const errorNode = error ? (
    <p id={errorId} role="alert" className={formFieldFrameStyles.error}>
      {error}
    </p>
  ) : null;

  const hintClassName =
    hintTone === "warning"
      ? formFieldFrameStyles.hintWarning
      : formFieldFrameStyles.hint;
  const hintNode = hint ? (
    <p id={hintId} className={hintClassName}>
      {hint}
    </p>
  ) : null;

  return (
    <div className={cn(formFieldFrameStyles.container, className)}>
      {labelAction ? (
        <div className={formFieldFrameStyles.labelRow}>
          {labelNode}
          {labelAction}
        </div>
      ) : (
        labelNode
      )}
      {/* Publishes the control id + description ids so Input/Select/Textarea
          inside the frame wire themselves (aria-describedby / aria-invalid). */}
      <FieldControlProvider
        value={{ controlId, describedById, invalid: Boolean(error) }}
      >
        {children}
      </FieldControlProvider>
      {counter ? (
        <div className={formFieldFrameStyles.counterRow}>
          <div className={formFieldFrameStyles.counterNote}>
            {errorNode}
            {hintNode}
          </div>
          <CharacterCount
            id={`${controlId}-count`}
            value={counter.value}
            limits={{ min: 0, max: counter.max }}
          />
        </div>
      ) : null}
      {counter ? null : footerAction ? (
        <div className={formFieldFrameStyles.footerRow}>
          {errorNode ?? (hint ? hintNode : <span />)}
          <div className={formFieldFrameStyles.footerActionWrapper}>
            {footerAction}
          </div>
        </div>
      ) : (
        <>
          {errorNode}
          {hintNode}
        </>
      )}
    </div>
  );
}
