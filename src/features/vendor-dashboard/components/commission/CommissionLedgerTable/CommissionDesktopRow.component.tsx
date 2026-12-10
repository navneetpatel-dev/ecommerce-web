import { RecordDetailMenu } from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { TableRow, TableCell } from "@/shared/components/ui/table";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { commissionLedgerTableStyles } from "../../../styles/commission/commissionLedgerTable.styles";
import type { CommissionRowViewModel } from "../../../hooks/commission/useCommissionLedgerPresentation.hook";

interface CommissionDesktopRowProps {
  row: CommissionRowViewModel;
}

export function CommissionDesktopRow({ row }: CommissionDesktopRowProps) {
  return (
    <TableRow>
      <TableCell className={commissionLedgerTableStyles.desktopCellBody}>
        {row.dateLabel}
      </TableCell>
      <TableCell className={commissionLedgerTableStyles.desktopCellAmount}>
        {row.saleAmountLabel}
      </TableCell>
      <TableCell className={commissionLedgerTableStyles.desktopCell}>
        {row.rateLabel}
      </TableCell>
      <TableCell className={commissionLedgerTableStyles.desktopCellAmount}>
        {row.commissionAmountLabel}
      </TableCell>
      <TableCell className={commissionLedgerTableStyles.desktopCellAmount}>
        {row.gstAmountLabel}
      </TableCell>
      <TableCell className={commissionLedgerTableStyles.desktopCellAmount}>
        {row.tdsAmountLabel}
      </TableCell>
      <TableCell className={commissionLedgerTableStyles.desktopCell}>
        {row.tdsRateLabel}
      </TableCell>
      <TableCell className={commissionLedgerTableStyles.desktopCell}>
        <StatusBadge status={row.status} />
        <RecordDetailMenu detailPresentation="commission" record={row.record} />
      </TableCell>
    </TableRow>
  );
}
