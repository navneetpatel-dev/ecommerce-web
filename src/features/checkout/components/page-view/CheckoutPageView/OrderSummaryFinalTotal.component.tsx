import { LABELS } from "@/shared/constants/labels";
import { MoneyAmount } from "@/shared/components/display/MoneyAmount.component";
import { AmountsUnavailableNotice } from "@/shared/components/notices/AmountsUnavailableNotice.component";
import {
  CURRENCY_SYMBOL,
  formatInr,
} from "@/shared/utils/formatting/orderFormat";
import { ORDER_SUMMARY_PANEL_STYLES as styles } from "../../../styles/page-view/orderSummaryPanel.styles";

interface OrderSummaryFinalTotalProps {
  label: string;
  total?: number;
  pending: boolean;
  hint: string;
  /** Set when the wallet pays part of it, so the full order total is still named. */
  grandTotalFormatted?: string | null;
  amountsUnavailable: boolean;
  onRetryAmounts?: () => void;
}

/** The payable amount, pinned under the summary's scrolling part. */
export function OrderSummaryFinalTotal({
  label,
  total,
  pending,
  hint,
  grandTotalFormatted,
  amountsUnavailable,
  onRetryAmounts,
}: OrderSummaryFinalTotalProps) {
  return (
    <div className={styles.footer}>
      <div className={styles.finalTotalRow}>
        <span className={styles.finalTotalLabel}>{label}</span>
        <span className={styles.finalTotalValue}>
          <MoneyAmount
            value={total}
            pending={pending}
            unavailable={amountsUnavailable}
            fallbackClassName="text-[1.125rem]"
          />
        </span>
      </div>

      {/* AT never sees in-place re-renders — announce the settled total. */}
      <span role="status" aria-atomic="true" className={styles.totalStatus}>
        {total == null || pending || amountsUnavailable
          ? ""
          : `${label}: ${formatInr(total)}`}
      </span>

      {grandTotalFormatted ? (
        <p className={styles.grandTotalReference}>
          {LABELS.orderTotalLabel}: {CURRENCY_SYMBOL}
          {grandTotalFormatted}
        </p>
      ) : null}

      {amountsUnavailable ? (
        <AmountsUnavailableNotice
          className={styles.amountsUnavailableNotice}
          onRetry={onRetryAmounts}
        />
      ) : (
        <p className={styles.totalHint}>{hint}</p>
      )}
    </div>
  );
}
