import { cn } from "@/shared/utils/dom/cn";
import { statusBadgeStyles } from "./statusBadge.styles";

/** The status pill, with room for its icon. */
const pill = cn(statusBadgeStyles.base, "inline-flex items-center gap-1.5");

export const documentStatusStyles = {
  verifiedBadge: cn(pill, statusBadgeStyles.tone.success),
  pendingBadge: cn(pill, statusBadgeStyles.tone.warning),
  rejectedBadge: cn(pill, statusBadgeStyles.tone.destructive),
  notUploadedBadge: cn(pill, statusBadgeStyles.tone.tag),

  badgeIcon: "size-3.5 shrink-0",

  verifiedTile:
    "flex size-9 shrink-0 items-center justify-center rounded-lg bg-success-subtle text-success ring-1 ring-success/30",
  pendingTile:
    "flex size-9 shrink-0 items-center justify-center rounded-lg bg-warning-subtle text-warning ring-1 ring-warning/30",
  rejectedTile:
    "flex size-9 shrink-0 items-center justify-center rounded-lg bg-danger-subtle text-danger ring-1 ring-danger/30",
  notUploadedTile:
    "flex size-9 shrink-0 items-center justify-center rounded-lg bg-paper text-ink-muted ring-1 ring-line",

  tileIcon: "size-4.5",
} as const;

export const documentViewerStyles = {
  button:
    "group/viewer inline-flex h-7.5 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 text-caption font-semibold text-ink transition-all hover:border-brand/70 hover:bg-surface-raised hover:shadow-elevation-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:pointer-events-none disabled:opacity-50 tap-target",
  badgeTag:
    "flex h-4.5 min-w-4.5 items-center justify-center rounded-full border px-1 text-[0.6875rem] font-bold tracking-tight",
  icon: "size-2.5 shrink-0",
  labelText:
    "font-semibold text-ink group-hover/viewer:text-brand transition-colors whitespace-nowrap",
  externalIcon:
    "size-3 text-ink-muted group-hover/viewer:text-brand transition-colors shrink-0 ml-0.5",
  variants: {
    pdf: "bg-danger-subtle text-danger border-danger/30",
    docx: "bg-brand-subtle text-brand border-brand/30",
    image: "bg-accent-subtle text-accent border-accent/30",
    generic: "bg-line/40 text-ink-muted border-line-strong",
  },
} as const;
