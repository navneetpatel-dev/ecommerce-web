import { RecordDetailMenu } from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { TableRow, TableCell } from "@/shared/components/ui/table";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { payoutsTableStyles } from "../../../styles/payouts/payoutsTable.styles";
import type { PayoutRowViewModel } from "../../../hooks/payouts/usePayoutsTablePresentation.hook";

interface PayoutDesktopRowProps {
  row: PayoutRowViewModel;
}

export function PayoutDesktopRow({ row }: PayoutDesktopRowProps) {
  return (
    <TableRow>
      <TableCell className={payoutsTableStyles.desktopCellBody}>
        {row.periodLabel}
      </TableCell>
      <TableCell className={payoutsTableStyles.desktopCellAmount}>
        {row.amountLabel}
        {row.breakdownLabel ? (
          <span className={payoutsTableStyles.breakdownNote}>
            {row.breakdownLabel}
          </span>
        ) : null}
      </TableCell>
      <TableCell className={payoutsTableStyles.desktopCell}>
        <StatusBadge status={row.status} />
        <RecordDetailMenu detailPresentation="payout" record={row.record} />
      </TableCell>
      <TableCell className={payoutsTableStyles.desktopCellMuted}>
        {row.detailsLabel}
      </TableCell>
    </TableRow>
  );
}
