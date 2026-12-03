import { RecordDetailMenu } from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { payoutsTableStyles } from "../../../styles/payouts/payoutsTable.styles";
import type { PayoutRowViewModel } from "../../../hooks/payouts/usePayoutsTablePresentation.hook";

interface PayoutMobileCardProps {
  row: PayoutRowViewModel;
}

export function PayoutMobileCard({ row }: PayoutMobileCardProps) {
  return (
    <li className={payoutsTableStyles.mobileCard}>
      <div className={payoutsTableStyles.mobileCardHeader}>
        <p className={payoutsTableStyles.mobileCardPeriod}>{row.periodLabel}</p>
        <StatusBadge status={row.status} />
        <RecordDetailMenu detailPresentation="payout" record={row.record} />
      </div>
      <p className={payoutsTableStyles.mobileCardAmount}>{row.amountLabel}</p>
      {row.breakdownLabel ? (
        <p className={payoutsTableStyles.breakdownNote}>{row.breakdownLabel}</p>
      ) : null}
      <p className={payoutsTableStyles.mobileCardDetails}>{row.detailsLabel}</p>
    </li>
  );
}
