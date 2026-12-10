import { cn } from "@/shared/utils/dom/cn";
import { TabsList } from "@/shared/components/ui/tabs";
import { adminSectionTabsStyles } from "../../../styles/shared/adminSectionTabs.styles";
import { AdminSectionTabTrigger } from "./AdminSectionTabTrigger.component";
import type { AdminSectionTabItem } from "../../../types/shared/adminSectionTabs.types";

interface AdminSectionTabTriggersListProps {
  tabs: AdminSectionTabItem[];
  compact?: boolean;
  wrapCompact?: boolean;
  /** Show every tab from tablet width up, wrapping onto more rows, instead of scrolling. */
  fill?: boolean;
}

export function AdminSectionTabTriggersList({
  tabs,
  compact = false,
  wrapCompact = false,
  fill = false,
}: AdminSectionTabTriggersListProps) {
  return (
    <TabsList
      className={cn(
        compact
          ? wrapCompact
            ? adminSectionTabsStyles.tabsListCompactWrapping
            : adminSectionTabsStyles.tabsListCompact
          : adminSectionTabsStyles.tabsList,
        compact &&
          (tabs.length === 2 || tabs.length === 4) &&
          adminSectionTabsStyles.tabsListBalanced,
        fill && adminSectionTabsStyles.tabsListFill,
      )}
    >
      {tabs.map((tab) => (
        <AdminSectionTabTrigger key={tab.value} tab={tab} compact={compact} />
      ))}
    </TabsList>
  );
}
