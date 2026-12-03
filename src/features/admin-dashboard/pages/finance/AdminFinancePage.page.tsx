"use client";

import { useUrlTabState } from "@/shared/hooks/navigation/useUrlTabState.hook";
import { AdminDataPage } from "../shared/AdminDataPage.page";
import { AdminSectionTabs } from "../../components/shared/AdminSectionTabs.component";
import { AdminConfirmAction } from "../../components/shared/AdminConfirmAction.component";
import { useAdminFinancePage } from "../../hooks/finance/useAdminFinancePage";
import { AdminFinanceReportsTabs } from "../../components/finance/AdminFinanceReportsTabs.component";
import { AdminFinancePayoutsPanel } from "../../components/finance/AdminFinancePayoutsPanel.component";
import { AdminFinanceFilters } from "../../components/finance/AdminFinanceFilters.component";
import { adminFinancePageStyles as styles } from "./adminFinancePage.styles";
import { LABELS } from "@/shared/constants/labels";

const FINANCE_TABS = [
  "commissions",
  "commission-invoices",
  "payouts",
  "reports",
] as const;

export function AdminFinancePage() {
  const page = useAdminFinancePage();
  const [activeTab, setActiveTab] = useUrlTabState(FINANCE_TABS, "commissions");

  const tabs = [
    {
      value: "commissions",
      label: LABELS.commissions,
      content: (
        <div className={styles.payoutsStack}>
          <AdminFinanceFilters {...page.commissionsFilters} />
          <AdminDataPage
            detailPresentation="commission"
            title={page.commissions.title}
            permission={page.commissions.permission}
            load={page.commissions.load}
            fetchRowDetail={
              page.commissions.fetchDetail ??
              (async (row) => row as unknown as Record<string, unknown>)
            }
            columnKeys={page.commissions.columnKeys}
            hideTitle
          />
        </div>
      ),
    },
    {
      value: "commission-invoices",
      label: LABELS.commissionInvoices,
      content: (
        <div className={styles.payoutsStack}>
          <AdminFinanceFilters {...page.invoicesFilters} />
          <AdminDataPage
            detailPresentation="invoice"
            title={page.commissionInvoices.title}
            permission={page.commissionInvoices.permission}
            load={page.commissionInvoices.load}
            actions={page.commissionInvoices.actions}
            fetchRowDetail={
              page.commissionInvoices.fetchDetail ??
              (async (row) => row as unknown as Record<string, unknown>)
            }
            columnKeys={page.commissionInvoices.columnKeys}
            hideTitle
          />
        </div>
      ),
    },
    {
      value: "payouts",
      label: LABELS.payouts,
      content: (
        <AdminFinancePayoutsPanel
          payouts={page.payouts}
          filters={page.payoutsFilters}
          payoutRevision={page.payoutRevision}
        />
      ),
    },
    {
      value: "reports",
      label: LABELS.reports,
      content: <AdminFinanceReportsTabs />,
    },
  ];

  return (
    <AdminSectionTabs
      title={LABELS.financePayouts}
      defaultValue="commissions"
      value={activeTab}
      onValueChange={setActiveTab}
      compactTabs
      tabsRight={
        activeTab === "payouts" ? (
          <AdminConfirmAction
            label={LABELS.processPayouts}
            dialogVariant="warning"
            tone="success"
            inline
            triggerVariant="default"
            title={LABELS.confirmProcessPayoutsTitle}
            description={LABELS.confirmProcessPayoutsBody}
            onConfirm={page.processPayouts}
          />
        ) : undefined
      }
      tabs={tabs}
    />
  );
}
