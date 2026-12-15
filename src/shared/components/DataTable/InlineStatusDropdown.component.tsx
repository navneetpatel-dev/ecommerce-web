"use client";

import { useState } from "react";
import { ChevronDown, Loader2 } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/components/ui/popover";
import { cn } from "@/shared/utils/dom/cn";

export interface InlineStatusOption {
  value: string;
  label: string;
  tone?: "default" | "success" | "warning" | "danger" | "info";
  description?: string;
}

export interface InlineStatusDropdownProps {
  currentStatus: string;
  options: InlineStatusOption[];
  onStatusChange: (newStatus: string) => Promise<void> | void;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

const TONE_CLASSES: Record<
  NonNullable<InlineStatusOption["tone"]>,
  { dot: string; badge: string }
> = {
  default: {
    dot: "bg-ink-muted",
    badge: "border-line bg-surface-raised text-ink",
  },
  success: {
    dot: "bg-success",
    badge: "border-success/35 bg-success-subtle text-success",
  },
  warning: {
    dot: "bg-warning",
    badge: "border-warning/35 bg-warning-subtle text-warning",
  },
  danger: {
    dot: "bg-danger",
    badge: "border-danger/35 bg-danger-subtle text-danger",
  },
  info: {
    dot: "bg-info",
    badge: "border-info/35 bg-info-subtle text-info",
  },
};

export function InlineStatusDropdown({
  currentStatus,
  options,
  onStatusChange,
  disabled = false,
  className,
  ariaLabel = "Change status",
}: InlineStatusDropdownProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const currentOption = options.find((opt) => opt.value === currentStatus) ?? {
    value: currentStatus,
    label: currentStatus,
    tone: "default" as const,
  };

  const currentTone = currentOption.tone || "default";
  const toneStyle = TONE_CLASSES[currentTone] ?? TONE_CLASSES.default;

  const handleSelect = async (newValue: string) => {
    if (newValue === currentStatus || loading) {
      setOpen(false);
      return;
    }

    try {
      setLoading(true);
      await Promise.resolve(onStatusChange(newValue));
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled || loading}
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "group inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-caption font-medium transition-all shadow-2xs",
            "hover:ring-2 hover:ring-brand/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
            disabled && "cursor-not-allowed opacity-60",
            toneStyle.badge,
            className,
          )}
          aria-label={`${ariaLabel}: currently ${currentOption.label}`}
        >
          {loading ? (
            <Loader2 className="size-2.5 animate-spin" aria-hidden />
          ) : (
            <span
              className={cn("size-1.5 rounded-full shrink-0", toneStyle.dot)}
              aria-hidden
            />
          )}
          <span className="truncate">{currentOption.label}</span>
          {!disabled && (
            <ChevronDown
              className={cn(
                "size-3 opacity-60 group-hover:opacity-100 transition-transform duration-150",
                open && "rotate-180",
              )}
              aria-hidden
            />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={4}
        onClick={(e) => e.stopPropagation()}
        className="w-48 p-1.5 space-y-0.5 z-50 bg-surface-raised border-line shadow-elevation-2"
      >
        <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
          Update status
        </p>
        {options.map((opt) => {
          const isSelected = opt.value === currentStatus;
          const optTone = opt.tone || "default";
          const optToneStyle = TONE_CLASSES[optTone] ?? TONE_CLASSES.default;

          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleSelect(opt.value)}
              className={cn(
                "flex w-full items-center gap-2 rounded px-2 py-1.5 text-caption text-ink transition-colors text-left",
                isSelected
                  ? "bg-brand/10 text-brand font-semibold"
                  : "hover:bg-surface-raised",
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full shrink-0",
                  optToneStyle.dot,
                )}
                aria-hidden
              />
              <span className="flex-1 truncate">{opt.label}</span>
              {isSelected ? (
                <span className="text-[10px] font-mono text-brand">✓</span>
              ) : null}
            </button>
          );
        })}
      </PopoverContent>
    </Popover>
  );
}
