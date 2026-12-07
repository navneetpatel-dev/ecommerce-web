import { TabsTrigger } from "@/shared/components/ui/tabs";
import { LABELS } from "@/shared/constants/labels";
import { adminSectionTabsStyles } from "../../../styles/shared/adminSectionTabs.styles";
import type { AdminSectionTabItem } from "../../../types/shared/adminSectionTabs.types";

interface AdminSectionTabTriggerProps {
  tab: AdminSectionTabItem;
  compact?: boolean;
}

export function AdminSectionTabTrigger({
  tab,
  compact = false,
}: AdminSectionTabTriggerProps) {
  const Icon = tab.icon;
  const hasCount = typeof tab.count === "number" && tab.count > 0;
  const countDisplay =
    tab.count && tab.count > 99 ? LABELS.countOverflow : tab.count;

  return (
    <TabsTrigger
      value={tab.value}
      className={
        compact
          ? adminSectionTabsStyles.tabTriggerCompact
          : adminSectionTabsStyles.tabTrigger
      }
    >
      {Icon ? <Icon className="size-3.5 shrink-0" aria-hidden /> : null}
      <span>{tab.label}</span>
      {hasCount ? (
        compact ? (
          <span
            aria-label={String(tab.count)}
            className={adminSectionTabsStyles.inlineCount}
          >
            ({countDisplay})
          </span>
        ) : (
          <span
            aria-label={String(tab.count)}
            className={adminSectionTabsStyles.badge}
          >
            {countDisplay}
          </span>
        )
      ) : null}
    </TabsTrigger>
  );
}
