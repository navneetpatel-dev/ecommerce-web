import { RecordDetailMenu } from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { TableCardField } from "@/shared/components/DataTable/TableCardField.component";
import { tableCardStyles as styles } from "@/shared/styles/table.styles";
import { cn } from "@/shared/utils/dom/cn";
import { LABELS } from "@/shared/constants/labels";

import type { PayoutRowViewModel } from "../../../hooks/payouts/usePayoutsTablePresentation.hook";

interface PayoutMobileCardProps {
  row: PayoutRowViewModel;
}

export function PayoutMobileCard({ row }: PayoutMobileCardProps) {
  const breakdown = row.breakdown;

  return (
    <li className={styles.card}>
      <div
        className={cn(
          styles.headerWithActions,
          styles.expandableHeader,
          styles.headerStatusColumns,
        )}
        data-card-header-actions=""
      >
        <p className={cn(styles.identity, styles.headerIdentity)}>
          {row.periodLabel}
        </p>
        <div className={styles.headerStatus}>
          <StatusBadge status={row.status} />
        </div>
        <RecordDetailMenu
          detailPresentation="payout"
          record={row.record}
          inline
        />
      </div>
      <dl className={cn(styles.section, styles.metrics)}>
        <TableCardField label={LABELS.netPayout} layout="metric">
          {row.amountLabel}
        </TableCardField>
        {breakdown && (
          <>
            <TableCardField label={LABELS.payoutGross} layout="metric">
              {breakdown.gross}
            </TableCardField>
            <TableCardField label={LABELS.tdsAmount} layout="metric">
              {breakdown.tds}
            </TableCardField>
            <TableCardField label={LABELS.commissionGst} layout="metric">
              {breakdown.gst}
            </TableCardField>
            <TableCardField label={LABELS.payoutAdjustments} layout="metric">
              {breakdown.adjustments}
            </TableCardField>
          </>
        )}
        <TableCardField
          label={LABELS.details}
          layout="wide"
          className={styles.inlineField}
          valueClassName={
            row.status === "FAILED" ? styles.dangerValue : undefined
          }
        >
          {row.detailsLabel}
        </TableCardField>
      </dl>
    </li>
  );
}
