import { TabsList } from "@/shared/components/ui/tabs";
import { adminSectionTabsStyles } from "../../../styles/shared/adminSectionTabs.styles";
import { AdminSectionTabTrigger } from "./AdminSectionTabTrigger.component";
import type { AdminSectionTabItem } from "../../../types/shared/adminSectionTabs.types";

interface AdminSectionTabTriggersListProps {
  tabs: AdminSectionTabItem[];
  compact?: boolean;
  wrapCompact?: boolean;
}

export function AdminSectionTabTriggersList({
  tabs,
  compact = false,
  wrapCompact = false,
}: AdminSectionTabTriggersListProps) {
  return (
    <TabsList
      className={
        compact
          ? wrapCompact
            ? adminSectionTabsStyles.tabsListCompactWrapping
            : adminSectionTabsStyles.tabsListCompact
          : adminSectionTabsStyles.tabsList
      }
    >
      {tabs.map((tab) => (
        <AdminSectionTabTrigger key={tab.value} tab={tab} compact={compact} />
      ))}
    </TabsList>
  );
}
