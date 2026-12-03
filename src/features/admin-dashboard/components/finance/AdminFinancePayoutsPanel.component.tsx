"use client";

import { AdminDataPage } from "../../pages/shared/AdminDataPage.page";
import {
  AdminFinanceFilters,
  type AdminFinanceFiltersProps,
} from "./AdminFinanceFilters.component";
import type { AdminListPageModel } from "../../types/shared/adminListPage.types";
import { adminFinancePageStyles } from "../../pages/finance/adminFinancePage.styles";

interface AdminFinancePayoutsPanelProps {
  payouts: AdminListPageModel;
  filters: AdminFinanceFiltersProps;
  payoutRevision: number;
}

export function AdminFinancePayoutsPanel({
  payouts,
  filters,
  payoutRevision,
}: AdminFinancePayoutsPanelProps) {
  return (
    <div className={adminFinancePageStyles.payoutsStack}>
      <AdminFinanceFilters {...filters} />
      <AdminDataPage
        detailPresentation="payout"
        key={payoutRevision}
        title={payouts.title}
        permission={payouts.permission}
        load={payouts.load}
        actions={payouts.actions}
        fetchRowDetail={
          payouts.fetchDetail ??
          (async (row) => row as unknown as Record<string, unknown>)
        }
        columnKeys={payouts.columnKeys}
        hideTitle
      />
    </div>
  );
}
