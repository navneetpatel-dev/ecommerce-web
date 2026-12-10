import { RecordDetailMenu } from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { TableCardField } from "@/shared/components/DataTable/TableCardField.component";
import { tableCardStyles as styles } from "@/shared/styles/table.styles";
import { cn } from "@/shared/utils/dom/cn";
import { LABELS } from "@/shared/constants/labels";

import type { CommissionRowViewModel } from "../../../hooks/commission/useCommissionLedgerPresentation.hook";

interface CommissionMobileCardProps {
  row: CommissionRowViewModel;
}

export function CommissionMobileCard({ row }: CommissionMobileCardProps) {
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
          {row.dateLabel}
        </p>
        <div className={styles.headerStatus}>
          <StatusBadge status={row.status} />
        </div>
        <RecordDetailMenu
          detailPresentation="commission"
          record={row.record}
          inline
        />
      </div>
      <dl className={cn(styles.section, styles.metrics)}>
        <TableCardField label={LABELS.saleAmount} layout="metric">
          {row.saleAmountLabel}
        </TableCardField>
        <TableCardField label={LABELS.commissionRate} layout="metric">
          {row.rateLabel}
        </TableCardField>
        <TableCardField label={LABELS.commissionAmount} layout="metric">
          {row.commissionAmountLabel}
        </TableCardField>
        <TableCardField label="GST on sale" layout="metric">
          {row.gstAmountLabel}
        </TableCardField>
        <TableCardField label={LABELS.tdsAmount} layout="metric">
          {row.tdsAmountLabel}
        </TableCardField>
        <TableCardField label="TDS rate" layout="metric">
          {row.tdsRateLabel}
        </TableCardField>
      </dl>
    </li>
  );
}
