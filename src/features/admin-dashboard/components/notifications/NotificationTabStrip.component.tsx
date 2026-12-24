"use client";

import { cn } from "@/shared/utils/dom/cn";

export type NotificationTab = "logs" | "broadcasts" | "suppressions";

const TABS: ReadonlyArray<{ id: NotificationTab; label: string }> = [
  { id: "logs", label: "Delivery logs" },
  { id: "broadcasts", label: "Broadcast history" },
  { id: "suppressions", label: "Suppressed addresses" },
];

interface NotificationTabStripProps {
  activeTab: NotificationTab;
  onSelect: (tab: NotificationTab) => void;
}

/** Switches between delivery logs, past broadcasts and suppressed addresses. */
export function NotificationTabStrip({
  activeTab,
  onSelect,
}: NotificationTabStripProps) {
  return (
    <div className="scrollbar-none flex min-w-0 max-w-full items-center gap-1 overflow-x-auto overscroll-x-contain">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onSelect(tab.id)}
          className={cn(
            "shrink-0 whitespace-nowrap max-sm:min-h-11 px-4 max-sm:px-3 py-2 text-body-sm font-medium border-b-2 transition-colors cursor-pointer",
            activeTab === tab.id
              ? "border-brand text-brand"
              : "border-transparent text-ink-muted hover:text-ink",
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
