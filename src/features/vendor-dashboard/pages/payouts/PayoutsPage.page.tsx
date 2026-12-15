"use client";

import {
  AdminFinanceFilters,
  AdminSectionTabs,
} from "@/features/admin-dashboard";
import { usePayoutsPage } from "../../hooks/payouts/usePayoutsPage.hook";
import { CommissionLedgerTable } from "../../components/commission/CommissionLedgerTable.component";
import { CommissionInvoicesTable } from "../../components/commission/CommissionInvoicesTable.component";
import { PayoutsTable } from "../../components/payouts/PayoutsTable.component";
import { VendorSettlementReportPanel } from "../../components/payouts/VendorSettlementReportPanel.component";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { LABELS } from "@/shared/constants/labels";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";

export function PayoutsPage() {
  const page = usePayoutsPage();
  const tabs = [
    {
      value: "commissions",
      label: LABELS.commissions,
      content: (
        <div className={workspacePageStyles.pageStack}>
          <AdminFinanceFilters {...page.commissions.filters} />
          <CommissionLedgerTable
            commissions={page.commissions.data}
            {...page.commissions.table}
          />
        </div>
      ),
    },
    {
      value: "commission-invoices",
      label: LABELS.commissionInvoices,
      content: (
        <div className={workspacePageStyles.pageStack}>
          <AdminFinanceFilters {...page.invoices.filters} />
          <CommissionInvoicesTable
            invoices={page.invoices.data?.items}
            {...page.invoices.table}
          />
        </div>
      ),
    },
    {
      value: "payouts",
      label: LABELS.payouts,
      content: (
        <div className={workspacePageStyles.pageStack}>
          <AdminFinanceFilters {...page.payouts.filters} />
          <PayoutsTable payouts={page.payouts.data} {...page.payouts.table} />
        </div>
      ),
    },
    {
      value: "reports",
      label: LABELS.reports,
      content: <VendorSettlementReportPanel />,
    },
  ];

  return (
    <RequirePermission permission={PERMISSIONS.PAYOUT_VIEW}>
      <AdminSectionTabs
        title={LABELS.payouts}
        defaultValue="commissions"
        compactTabs
        tabs={tabs}
      />
    </RequirePermission>
  );
}
