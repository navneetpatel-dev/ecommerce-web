"use client";

import { AlertCircle, Check } from "lucide-react";
import { cn } from "@/shared/utils/dom/cn";

interface PasswordRequirementsHintProps {
  value?: string;
  open?: boolean;
  className?: string;
}

const PASSWORD_RULES = [
  {
    id: "length",
    label: "At least 8 characters",
    test: (value: string) => value.length >= 8,
  },
  {
    id: "uppercase",
    label: "One uppercase letter (A–Z)",
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    id: "lowercase",
    label: "One lowercase letter (a–z)",
    test: (value: string) => /[a-z]/.test(value),
  },
  {
    id: "number",
    label: "One number (0–9)",
    test: (value: string) => /[0-9]/.test(value),
  },
  {
    id: "special",
    label: "One special character (!@#$...)",
    test: (value: string) => /[^A-Za-z0-9]/.test(value),
  },
] as const;

export function PasswordRequirementsHint({
  value = "",
  open = true,
  className,
}: PasswordRequirementsHintProps) {
  if (!open) return null;
  const hasValue = value.length > 0;
  const results = PASSWORD_RULES.map((rule) => ({
    ...rule,
    met: rule.test(value),
  }));
  const metCount = results.filter((rule) => rule.met).length;
  const allMet = metCount === PASSWORD_RULES.length;

  const strengthLabel = !hasValue
    ? "Password requirements"
    : allMet
      ? "Strong password"
      : metCount >= 3
        ? "Getting stronger"
        : "Weak password";

  const barTone = !hasValue
    ? "bg-line"
    : allMet
      ? "bg-success"
      : metCount >= 3
        ? "bg-warning"
        : "bg-danger";

  return (
    <div
      className={cn(
        "mt-2 space-y-2.5 rounded-md border border-line/80 bg-paper/50 p-3 text-caption",
        className,
      )}
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "font-medium",
              !hasValue
                ? "text-ink-muted"
                : allMet
                  ? "text-success"
                  : metCount >= 3
                    ? "text-warning"
                    : "text-danger",
            )}
          >
            {strengthLabel}
          </span>
          {hasValue ? (
            <span className="tabular-nums text-ink-faint">
              {metCount}/{PASSWORD_RULES.length}
            </span>
          ) : null}
        </div>
        <div aria-hidden="true" className="flex gap-1">
          {PASSWORD_RULES.map((rule, index) => (
            <span
              key={rule.id}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors",
                index < metCount ? barTone : "bg-line/70",
              )}
            />
          ))}
        </div>
      </div>

      <ul aria-label="Password requirements" className="space-y-1">
        {results.map((rule) => {
          const itemTone = rule.met
            ? "text-success"
            : hasValue
              ? "text-danger"
              : "text-ink-muted";

          return (
            <li
              key={rule.id}
              className={cn(
                "flex items-center gap-2 transition-colors",
                itemTone,
              )}
            >
              {rule.met ? (
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : hasValue ? (
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="mx-1 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-faint"
                />
              )}
              <span>{rule.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
