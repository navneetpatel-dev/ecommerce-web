"use client";
import { useEffect, useRef, useState } from "react";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import {
  applyApiErrorsToForm,
  getFormLevelApiError,
} from "@/shared/utils/api-errors/applyApiFormErrors";
import { ApiError } from "@/shared/types/apiError.types";
import { parseApiFieldErrors } from "@/shared/utils/api-errors/apiErrorMessage";
/** Apply one response once. Corrections clear stale server errors; unmapped errors stay visible. */
export function useApiFormErrors<T extends FieldValues>(
  form: UseFormReturn<T>,
  apiError: unknown,
  fallback: string,
  fieldMap?: Partial<Record<string, keyof T & string>>,
  errorScope?: unknown,
) {
  const applied = useRef<{ error: unknown; scope: unknown } | null>(null);
  const pending = useRef(new Map<Path<T>, string | undefined>());
  const [dismissed, setDismissed] = useState<unknown>(null);
  useEffect(() => {
    if (!apiError) {
      applied.current = null;
      pending.current.clear();
      return;
    }
    if (applied.current?.error === apiError) {
      if (applied.current.scope !== errorScope) {
        for (const path of pending.current.keys())
          if (form.getFieldState(path).error?.type === "server")
            form.clearErrors(path);
        pending.current.clear();
        applied.current.scope = errorScope;
        setDismissed(apiError);
      }
      return;
    }
    applied.current = { error: apiError, scope: errorScope };
    pending.current.clear();
    setDismissed(null);
    if (apiError instanceof ApiError)
      for (const key of Object.keys(parseApiFieldErrors(apiError.details))) {
        const path = (fieldMap?.[key] ?? key) as Path<T>;
        pending.current.set(path, JSON.stringify(form.getValues(path)));
      }
    applyApiErrorsToForm(
      form,
      apiError,
      fieldMap as Partial<Record<string, Path<T>>> | undefined,
    );
    const frame = requestAnimationFrame(() => {
      const root =
        Array.from(
          document.querySelectorAll('[role="dialog"][data-state="open"]'),
        ).at(-1) ?? document;
      const invalid = Array.from(
        root.querySelectorAll<HTMLElement>('[aria-invalid="true"]'),
      ).find((element) => element.getClientRects().length);
      if (invalid) {
        invalid.focus();
        invalid.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [apiError, form, fieldMap, errorScope]);
  useEffect(() => {
    if (!apiError || !pending.current.size) return;
    const subscription = form.watch(() => {
      for (const [path, value] of pending.current) {
        if (JSON.stringify(form.getValues(path)) === value) continue;
        pending.current.delete(path);
        if (form.getFieldState(path).error?.type === "server")
          form.clearErrors(path);
      }
      if (!pending.current.size) setDismissed(apiError);
    });
    return () => subscription.unsubscribe();
  }, [apiError, form, fieldMap, errorScope]);
  return {
    formLevelError: getFormLevelApiError(
      dismissed === apiError ? null : apiError,
      fallback,
      true,
    ),
  };
}
