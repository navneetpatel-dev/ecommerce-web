import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LABELS } from "@/shared/constants/labels";
import type { useStockHistory } from "../hooks/useStockHistory.hook";
import { inventoryStyles as styles } from "../styles/inventory.styles";
import { StockMovementList } from "./StockMovementList.component";

type StockHistory = ReturnType<typeof useStockHistory>;

/** The history dialog's content: loading, failed, nothing recorded, or the changes. */
export function StockHistoryBody({ history }: { history: StockHistory }) {
  if (history.loading) return <Skeleton className={styles.loading} />;
  if (history.failed) {
    return (
      <p role="alert" className={styles.error}>
        {LABELS.stockHistoryFailed}
      </p>
    );
  }
  if (history.empty) {
    return <p className={styles.note}>{LABELS.stockHistoryEmpty}</p>;
  }
  const pager = history.hasPages ? (
    <div className={styles.pager}>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={history.onFirstPage}
        onClick={history.showNewer}
      >
        {LABELS.stockHistoryNewer}
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={history.onLastPage}
        onClick={history.showOlder}
      >
        {LABELS.stockHistoryOlder}
      </Button>
    </div>
  ) : null;

  return (
    <>
      <StockMovementList rows={history.rows} />
      {pager}
    </>
  );
}
