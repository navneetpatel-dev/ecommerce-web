"use client";

import { Skeleton } from "@/shared/components/ui/skeleton";
import { LABELS } from "@/shared/constants/labels";
import type { useStockAlertList } from "../../hooks/list/useStockAlertList.hook";
import { stockAlertListStyles as styles } from "../../styles/list/stockAlertList.styles";
import { StockAlertRows } from "./StockAlertRows.component";

/** What the shopper is waiting to hear about: loading, failed, nothing, or the list. */
export function StockAlertList({
  list,
}: {
  list: ReturnType<typeof useStockAlertList>;
}) {
  if (list.loading) return <Skeleton className={styles.loading} />;
  if (list.failed) {
    return (
      <p role="alert" className={styles.error}>
        {LABELS.stockAlertsFailed}
      </p>
    );
  }
  if (list.alerts.length === 0) {
    return <p className={styles.note}>{LABELS.stockAlertsEmpty}</p>;
  }
  return (
    <StockAlertRows
      alerts={list.alerts}
      disabled={list.stopping}
      onStop={list.stop}
    />
  );
}
