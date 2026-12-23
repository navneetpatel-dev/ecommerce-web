"use client";

import type { ComponentType } from "react";
import { cn } from "@/shared/utils/dom/cn";

export type QuickFilterTone =
  "default" | "success" | "warning" | "danger" | "info";

export interface QuickFilterChip<T extends string = string> {
  id: T;
  label: string;
  count?: number;
  isActive: boolean;
  onClick: () => void;
  tone?: QuickFilterTone;
  icon?: ComponentType<{ className?: string }>;
}

export interface QuickFilterChipsProps {
  chips: QuickFilterChip[];
  className?: string;
  ariaLabel?: string;
}

const activeToneStyles: Record<QuickFilterTone, string> = {
  default:
    "border-brand/40 bg-brand/10 text-brand font-semibold shadow-2xs ring-1 ring-brand/20",
  success:
    "border-success/35 bg-success-subtle text-success font-semibold shadow-2xs ring-1 ring-success/35",
  warning:
    "border-warning/35 bg-warning-subtle text-warning font-semibold shadow-2xs ring-1 ring-warning/35",
  danger:
    "border-danger/35 bg-danger-subtle text-danger font-semibold shadow-2xs ring-1 ring-danger/35",
  info: "border-info/35 bg-info-subtle text-info font-semibold shadow-2xs ring-1 ring-info/35",
};

const activeBadgeStyles: Record<QuickFilterTone, string> = {
  default: "bg-brand text-on-brand",
  success: "bg-success text-paper",
  warning: "bg-warning text-paper",
  danger: "bg-danger text-paper",
  info: "bg-info text-paper",
};

const toneIndicatorDot: Record<QuickFilterTone, string | null> = {
  default: null,
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
};

/**
 * One-click preset filter chips displayed directly above tables for frequent,
 * fast triage with semantic color toning (e.g. Danger for Critical, Success for Live).
 */
export function QuickFilterChips({
  chips,
  className,
  ariaLabel = "Quick filter presets",
}: QuickFilterChipsProps) {
  if (!chips.length) return null;

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        "flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5",
        className,
      )}
    >
      {chips.map((chip) => {
        const tone = chip.tone ?? "default";
        const Icon = chip.icon;
        const dotColor = toneIndicatorDot[tone];

        return (
          <button
            key={chip.id}
            type="button"
            aria-pressed={chip.isActive}
            onClick={chip.onClick}
            className={cn(
              "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-caption font-medium transition-all select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand active:scale-95",
              chip.isActive
                ? activeToneStyles[tone]
                : "border-line/70 bg-surface-muted/40 text-ink-muted hover:border-line hover:bg-surface-muted hover:text-ink",
            )}
          >
            {dotColor && (
              <span
                className={cn(
                  "size-1.5 rounded-full shrink-0 transition-transform",
                  dotColor,
                  chip.isActive ? "scale-125" : "opacity-80",
                )}
                aria-hidden
              />
            )}
            {Icon && <Icon className="size-3" />}
            <span className="truncate">{chip.label}</span>
            {chip.count != null && chip.count > 0 && (
              <span
                className={cn(
                  "ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold leading-none",
                  chip.isActive
                    ? activeBadgeStyles[tone]
                    : "bg-surface-muted text-ink-muted",
                )}
              >
                {chip.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
