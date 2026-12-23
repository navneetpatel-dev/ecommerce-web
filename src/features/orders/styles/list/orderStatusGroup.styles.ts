import { cn } from "@/shared/utils/dom/cn";

export type Tone = "neutral" | "progress" | "positive" | "caution" | "danger";

export const ORDER_STATUS_GROUP_STYLES = {
  compactGroup: (className?: string) =>
    cn(
      "flex flex-wrap items-center gap-x-3 gap-y-1.5 lg:max-xl:flex-col lg:max-xl:items-start",
      className,
    ),
  comfortableGroup: (className?: string) =>
    cn("flex flex-wrap items-center gap-2", className),
  badgeContainer: "relative",
  /** Read out, not shown: the value already says which status it is. */
  hiddenLabel: "sr-only",
  badgeWrapper: "flex",
  badge: "px-1.5 py-0.5 text-caption font-medium",
  compactLine: "relative",
  compactValue: (toneClass: string) =>
    cn(
      "inline-flex items-center gap-1.5 whitespace-nowrap text-caption leading-none",
      toneClass,
    ),
  compactDot: (dotClass: string) =>
    cn("h-1.5 w-1.5 shrink-0 rounded-full", dotClass),
  compactText: "inline-block font-medium lowercase first-letter:uppercase",
} as const;

export const TONE_CLASS: Record<Tone, string> = {
  neutral: "text-ink-muted",
  progress: "text-brand",
  positive: "text-success",
  caution: "text-warning",
  danger: "text-danger",
};

export const DOT_CLASS: Record<Tone, string> = {
  neutral: "bg-ink-faint",
  progress: "bg-brand",
  positive: "bg-success",
  caution: "bg-warning",
  danger: "bg-danger",
};
