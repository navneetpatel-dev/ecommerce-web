"use client";

import type { GiftCardView } from "@/features/giftCards";
import { DataTable } from "@/shared/components/DataTable";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { LABELS } from "@/shared/constants/labels";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { AdminGiftCardsFilters } from "../../components/gift-cards/AdminGiftCardsFilters.component";
import { GiftCardLifecycleActions } from "../../components/gift-cards/GiftCardLifecycleActions.component";
import { GiftCardLiabilityMetrics } from "../../components/gift-cards/GiftCardLiabilityMetrics.component";
import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";
import { IssueGiftCardDialog } from "../../components/gift-cards/IssueGiftCardDialog.component";
import { useAdminGiftCardsPage } from "../../hooks/gift-cards/useAdminGiftCardsPage.hook";
import { adminGiftCardsStyles as styles } from "../../styles/gift-cards/adminGiftCards.styles";

const getRowId = (row: GiftCardView) => row.id;

export function AdminGiftCardsPage() {
  return (
    <RequirePermission permission={PERMISSIONS.GIFT_CARD_MANAGE}>
      <AdminGiftCardsContent />
    </RequirePermission>
  );
}

function AdminGiftCardsContent() {
  const page = useAdminGiftCardsPage();
  const renderActions = (row: GiftCardView) => (
    <GiftCardLifecycleActions
      card={row}
      onDeactivate={page.handleDeactivate}
      onRetryRefund={page.handleRetryRefund}
      onResend={page.handleResend}
      onExtendExpiry={page.handleExtendExpiry}
    />
  );

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={workspacePageStyles.headerRowInline}>
          <div>
            <h1 className={styles.heading}>{LABELS.adminGiftCards}</h1>
            <p className={styles.description}>
              {LABELS.adminGiftCardsDescription}
            </p>
          </div>
          <IssueGiftCardDialog onSuccess={page.refresh} />
        </div>
      </header>
      <GiftCardLiabilityMetrics metrics={page.metrics} />
      <AdminGiftCardsFilters {...page.filters} />
      <DataTable
        detailPresentation="giftCardAdmin"
        ariaLabel={LABELS.giftCardsTableAria}
        columns={page.columns}
        rows={page.rows}
        getRowId={getRowId}
        loading={page.loading}
        refreshing={page.refreshing}
        error={page.error}
        pagination={page.pagination}
        actions={renderActions}
        fetchRowDetail={async (row) =>
          row as unknown as Record<string, unknown>
        }
      />
    </div>
  );
}
