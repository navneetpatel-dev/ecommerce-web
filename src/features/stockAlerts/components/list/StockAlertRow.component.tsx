"use client";

import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import type { WaitingStockAlert } from "../../api/notify-me/stockAlerts.api";
import { useStockAlertRow } from "../../hooks/list/useStockAlertRow.hook";
import { stockAlertListStyles as styles } from "../../styles/list/stockAlertList.styles";

export interface StockAlertRowProps {
  alert: WaitingStockAlert;
  disabled: boolean;
  onStop: (alert: WaitingStockAlert) => void;
}

export function StockAlertRow(props: StockAlertRowProps) {
  const row = useStockAlertRow(props);

  return (
    <li className={styles.row}>
      <div className={styles.text}>
        <Link href={row.href} className={styles.name}>
          {props.alert.product.name}
        </Link>
        <span className={styles.detail}>{row.detail}</span>
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={styles.stop}
        aria-label={row.stopName}
        disabled={props.disabled}
        onClick={row.handleStop}
      >
        {LABELS.stockAlertStop}
      </Button>
    </li>
  );
}
