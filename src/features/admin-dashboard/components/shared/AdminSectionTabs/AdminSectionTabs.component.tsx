"use client";

import type { ReactNode } from "react";
import { Tabs } from "@/shared/components/ui/tabs";
import { useUrlTabState } from "@/shared/hooks/navigation/useUrlTabState.hook";
import { adminSectionTabsStyles } from "../../../styles/shared/adminSectionTabs.styles";
import { AdminSectionTabTriggersList } from "./AdminSectionTabTriggersList.component";
import { AdminSectionTabPanelsList } from "./AdminSectionTabPanelsList.component";
import type { AdminSectionTabItem } from "../../../types/shared/adminSectionTabs.types";

export type { AdminSectionTabItem };

export interface AdminSectionTabsProps {
  title: string;
  description?: string;
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  headerAction?: ReactNode;
  tabsRight?: ReactNode;
  compactTabs?: boolean;
  wrapCompactTabs?: boolean;
  tabs: AdminSectionTabItem[];
  className?: string;
}

/** Segmented tab shell for admin list + queue screens (one panel visible at a time). */
export function AdminSectionTabs({
  title,
  description,
  defaultValue,
  value,
  onValueChange,
  headerAction,
  tabsRight,
  compactTabs = false,
  wrapCompactTabs = false,
  tabs,
  className,
}: AdminSectionTabsProps) {
  // In the URL, so Back from a detail page returns to the same tab.
  const [urlTab, setUrlTab] = useUrlTabState(
    tabs.map((item) => item.value),
    defaultValue,
  );
  const activeTab = value ?? urlTab;
  const handleTabChange = onValueChange ?? setUrlTab;

  return (
    <div className={adminSectionTabsStyles.root(className)}>
      <header
        className={
          headerAction
            ? adminSectionTabsStyles.headerWithAction
            : adminSectionTabsStyles.header
        }
      >
        <div className={adminSectionTabsStyles.headerCopy}>
          <h1 className={adminSectionTabsStyles.title}>{title}</h1>
          {description ? (
            <p className={adminSectionTabsStyles.description}>{description}</p>
          ) : null}
        </div>
        {headerAction}
      </header>

      <Tabs
        value={activeTab}
        onValueChange={handleTabChange}
        className={adminSectionTabsStyles.tabsRoot}
      >
        {tabsRight ? (
          <div className={adminSectionTabsStyles.tabsBarRow}>
            <AdminSectionTabTriggersList
              tabs={tabs}
              compact={compactTabs}
              wrapCompact={wrapCompactTabs}
            />
            <div className={adminSectionTabsStyles.tabsRight}>{tabsRight}</div>
          </div>
        ) : (
          <AdminSectionTabTriggersList
            tabs={tabs}
            compact={compactTabs}
            wrapCompact={wrapCompactTabs}
          />
        )}
        <AdminSectionTabPanelsList tabs={tabs} />
      </Tabs>
    </div>
  );
}
