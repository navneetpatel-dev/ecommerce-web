"use client";

import {
  RecordDetailMenu,
  RecordDetailRowAction,
} from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { Flag, PackagePlus, Truck } from "lucide-react";
import { tableCardStyles } from "@/shared/styles/table.styles";
import { cn } from "@/shared/utils/dom/cn";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { TableRowActions } from "@/shared/components/DataTable/TableRowActions.component";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { AdminConfirmAction } from "@/features/admin-dashboard";
import { VendorReturnDisputeDialog } from "../VendorReturnDisputeDialog.component";
import { useVendorReturnRestockAction } from "../../../hooks/returns/useVendorReturnRestockAction.hook";
import type { VendorReturnRowViewModel } from "../../../hooks/returns/useVendorReturnsTablePresentation.hook";
import { vendorReturnsTableStyles as styles } from "../../../styles/returns/vendorReturnsTable.styles";

interface VendorReturnRestockActionProps {
  row: VendorReturnRowViewModel;
  inline?: boolean;
}

/** Restock and dispute controls for a returned package. */
export function VendorReturnRestockAction({
  row,
  inline,
}: VendorReturnRestockActionProps) {
  const {
    disputeOpen,
    disputeSubmitting,
    handleOpenDispute,
    handleDisputeOpenChange,
    handleRestock,
    handleDisputeSubmit,
    handleDispatchReplacement,
  } = useVendorReturnRestockAction({ row });

  if (row.restocked && !row.canDispatchReplacement) {
    const restocked = (
      <span
        className={cn(styles.restockedText, inline && tableCardStyles.wide)}
      >
        {LABELS.returnRestocked}
      </span>
    );
    return (
      <>
        {!inline && restocked}
        <RecordDetailMenu
          detailPresentation="return"
          record={row.record}
          inline={inline}
        />
        {inline && restocked}
      </>
    );
  }

  if (row.isDisputed && !row.canRestock && !row.canDispatchReplacement) {
    const disputeLabel =
      row.disputeStatus === "PENDING"
        ? "Under Review"
        : (row.disputeStatus ?? "Disputed");
    return (
      <>
        <RecordDetailMenu
          detailPresentation="return"
          record={row.record}
          inline={inline}
        />
        <StatusBadge
          className={inline ? tableCardStyles.wide : undefined}
          status={
            row.disputeStatus === "PENDING"
              ? "PENDING"
              : (row.disputeStatus ?? "DISPUTED")
          }
          label={`Dispute: ${disputeLabel}`}
        />
      </>
    );
  }

  if (!row.canRestock && !row.canDispute && !row.canDispatchReplacement) {
    return (
      <RecordDetailMenu
        detailPresentation="return"
        record={row.record}
        inline={inline}
      />
    );
  }

  return (
    <>
      <TableRowActions inline={inline}>
        {row.record && (
          <RecordDetailRowAction
            detailPresentation="return"
            record={row.record}
          />
        )}
        {row.canDispatchReplacement ? (
          <AdminConfirmAction
            label={LABELS.returnDispatchReplacement}
            title={LABELS.returnDispatchReplacement}
            description={LABELS.returnDispatchReplacementBody}
            icon={Truck}
            requireReason
            reasonLabel={LABELS.returnReplacementTrackingNumber}
            reasonHint={LABELS.trackingNumberPlaceholder}
            reasonLimits={{ min: 1, max: 120 }}
            onConfirm={handleDispatchReplacement}
          />
        ) : null}
        {row.canRestock ? (
          <AdminConfirmAction
            label={LABELS.returnRestock}
            icon={PackagePlus}
            tone="neutral"
            title={LABELS.confirmRestockReturnTitle}
            description={formatLabel(LABELS.confirmRestockReturnBody, {
              name: row.productLabel,
            })}
            onConfirm={handleRestock}
          />
        ) : null}
        {row.canDispute ? (
          <RowActionButton
            icon={Flag}
            label={LABELS.returnDispute}
            onClick={handleOpenDispute}
          />
        ) : null}
      </TableRowActions>

      {row.canDispute ? (
        <VendorReturnDisputeDialog
          open={disputeOpen}
          productName={row.productLabel}
          submitting={disputeSubmitting}
          onOpenChange={handleDisputeOpenChange}
          onSubmit={handleDisputeSubmit}
        />
      ) : null}
    </>
  );
}
