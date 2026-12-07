"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Tabs } from "@/shared/components/ui/tabs";
import { useUrlTabState } from "@/shared/hooks/navigation/useUrlTabState.hook";
import { adminDetailLayoutStyles as styles } from "../../../styles/controls/adminDetailLayout.styles";
import { AdminSectionTabTriggersList } from "../../shared/AdminSectionTabs/AdminSectionTabTriggersList.component";
import { AdminSectionTabPanelsList } from "../../shared/AdminSectionTabs/AdminSectionTabPanelsList.component";
import type { AdminSectionTabItem } from "../../../types/shared/adminSectionTabs.types";
import {
  AdminSummaryStrip,
  type AdminSummaryItem,
} from "./AdminSummaryStrip.component";

interface AdminDetailLayoutProps {
  backHref: string;
  backLabel: string;
  title: string;
  subtitle?: ReactNode;
  /** Status chips shown next to the title. */
  badges?: ReactNode;
  actions?: ReactNode;
  /** A notice above the tabs (blocked, suspended, held). */
  banner?: ReactNode;
  summary?: AdminSummaryItem[];
  tabs: AdminSectionTabItem[];
  defaultTab: string;
}

/**
 * One layout for every admin detail page: back link, title with status chips and actions,
 * a summary strip, then tabs that live in the URL (`?tab=`) so Back and shared links keep them.
 */
export function AdminDetailLayout({
  backHref,
  backLabel,
  title,
  subtitle,
  badges,
  actions,
  banner,
  summary,
  tabs,
  defaultTab,
}: AdminDetailLayoutProps) {
  const [tab, setTab] = useUrlTabState(
    tabs.map((item) => item.value),
    defaultTab,
  );

  return (
    <div className={styles.root}>
      <Link href={backHref} className={styles.backLink}>
        <ArrowLeft size={14} aria-hidden />
        {backLabel}
      </Link>

      <header className={styles.header}>
        <div className={styles.headerInfo}>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>{title}</h1>
            {badges}
          </div>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </div>
        {actions ? <div className={styles.actions}>{actions}</div> : null}
      </header>

      {banner}

      {summary?.length ? <AdminSummaryStrip items={summary} /> : null}

      <Tabs value={tab} onValueChange={setTab} className={styles.tabs}>
        <AdminSectionTabTriggersList
          tabs={tabs}
          compact={false}
          wrapCompact={false}
        />
        <AdminSectionTabPanelsList tabs={tabs} />
      </Tabs>
    </div>
  );
}
